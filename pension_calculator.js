// 選択制確定給付企業年金シミュレーター - 計算ロジック（修正版 v3）

class PensionCalculator {
    constructor(data) {
        this.data = data;
        this.constants = data.constants;
    }

    // 標準報酬月額を取得
    getStandardMonthlyRemuneration(salary, grades) {
        for (let grade of grades) {
            if (salary >= grade.min && salary < grade.max) {
                return {
                    grade: grade.grade,
                    standard: grade.standard
                };
            }
        }
        // 最高等級を超える場合
        const lastGrade = grades[grades.length - 1];
        return {
            grade: lastGrade.grade,
            standard: lastGrade.standard
        };
    }

    // 健康保険料を計算（従業員負担分のみ）
    calculateHealthInsurance(standardRemuneration, kenpoRate, age) {
        const healthRate = kenpoRate / 2;  // 従業員負担は半分
        const kaigoRate = age >= this.constants.kaigo_age_start ? this.constants.kaigo_employee_rate : 0;
        
        const healthInsurance = Math.floor(standardRemuneration * healthRate);
        const kaigoInsurance = Math.floor(standardRemuneration * kaigoRate);
        
        return {
            health: healthInsurance,
            kaigo: kaigoInsurance,
            total: healthInsurance + kaigoInsurance
        };
    }

    // 厚生年金保険料を計算（従業員負担分のみ）
    calculatePensionInsurance(standardRemuneration) {
        return Math.floor(standardRemuneration * this.constants.pension_employee_rate);
    }

    // 雇用保険料を計算（従業員負担分のみ）
    calculateEmploymentInsurance(salary, isEmployee) {
        if (!isEmployee) return 0;
        return Math.floor(salary * this.constants.employment_employee_rate);
    }

    // 標準賞与額を計算（上限あり）
    calculateStandardBonus(bonus, maxHealthBonus = 5730000, maxPensionBonus = 1500000) {
        return {
            health: Math.min(Math.floor(bonus / 1000) * 1000, maxHealthBonus),
            pension: Math.min(Math.floor(bonus / 1000) * 1000, maxPensionBonus)
        };
    }

    // 給与所得控除を計算（令和2年以降の正しい計算式）
    calculateEmploymentIncomeDeduction(annualIncome) {
        if (annualIncome <= 1625000) {
            return 550000;
        } else if (annualIncome <= 1800000) {
            return Math.floor(annualIncome * 0.4 - 100000);
        } else if (annualIncome <= 3600000) {
            return Math.floor(annualIncome * 0.3 + 80000);
        } else if (annualIncome <= 6600000) {
            return Math.floor(annualIncome * 0.2 + 440000);
        } else if (annualIncome <= 8500000) {
            return Math.floor(annualIncome * 0.1 + 1100000);
        } else {
            return 1950000; // 上限
        }
    }

    // 給与所得控除を計算（住民税用）
    // 住民税の給与所得控除は所得税と同じ
    calculateResidentTaxDeduction(annualIncome) {
        return this.calculateEmploymentIncomeDeduction(annualIncome);
    }

    // 基礎控除を計算（所得税用・2025年年末調整基準）
    // 合計所得金額（年収 - 給与所得控除）に応じて段階的に変動
    calculateBasicDeduction(totalIncome) {
        if (totalIncome <= 1320000) {
            return 950000;
        } else if (totalIncome <= 3360000) {
            return 880000;
        } else if (totalIncome <= 4890000) {
            return 680000;
        } else if (totalIncome <= 6550000) {
            return 630000;
        } else if (totalIncome <= 23500000) {
            return 580000;
        } else {
            return 0; // 2350万円超は控除なし
        }
    }

    // 基礎控除を計算（住民税用）
    // 住民税の基礎控除は43万円固定
    calculateResidentBasicDeduction(totalIncome) {
        return 430000;
    }

    // 所得税を計算
    calculateIncomeTax(taxableIncome) {
        for (let bracket of this.data.tax_brackets) {
            if (taxableIncome >= bracket.min && taxableIncome < bracket.max) {
                return Math.round(taxableIncome * bracket.rate - bracket.deduction);
            }
        }
        return 0;
    }

    // 住民税を計算（課税所得の10%）
    calculateResidentTax(taxableIncome) {
        if (taxableIncome <= 0) return 0;
        return Math.round(taxableIncome * 0.1);
    }

    // メイン計算
    calculate(inputs) {
        const {
            employeeType,
            prefecture,
            position,
            gender,
            birthDate,
            retirementAge,
            monthlySalary,
            commuteAllowance,
            bonusAmount,
            bonusCount,
            monthlySavings,
            bonusSavings,
            spouseDeduction
        } = inputs;

        // 年齢を計算
        const today = new Date();
        const birth = new Date(birthDate);
        let age = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            age--;
        }

        // 協会けんぽ料率を取得
        const kenpoData = this.data.kenpo_rates.find(k => k.prefecture === prefecture);
        const kenpoRate = kenpoData ? kenpoData.rate : 0.10;

        const isEmployee = position === '従業員';

        // === 現行（積立前）の計算 ===
        const currentMonthlySalary = monthlySalary + commuteAllowance;
        const currentHealthGrade = this.getStandardMonthlyRemuneration(
            currentMonthlySalary, 
            this.data.health_grades
        );
        const currentPensionGrade = this.getStandardMonthlyRemuneration(
            currentMonthlySalary, 
            this.data.pension_grades
        );

        const currentHealthInsurance = this.calculateHealthInsurance(
            currentHealthGrade.standard, 
            kenpoRate, 
            age
        );
        const currentPensionInsurance = this.calculatePensionInsurance(
            currentPensionGrade.standard
        );
        const currentEmploymentInsurance = this.calculateEmploymentInsurance(
            currentMonthlySalary, 
            isEmployee
        );

        // 月額社会保険料合計（現行） = F11 + I11 + J11
        const currentMonthlyInsuranceTotal = currentHealthInsurance.total + currentPensionInsurance + currentEmploymentInsurance;

        // 賞与の計算（現行）
        const currentBonusAnnual = bonusAmount * bonusCount;
        const currentBonusStandard = this.calculateStandardBonus(currentBonusAnnual);
        
        const currentBonusHealthInsurance = this.calculateHealthInsurance(
            currentBonusStandard.health, 
            kenpoRate, 
            age
        );
        const currentBonusPensionInsurance = Math.floor(
            currentBonusStandard.pension * this.constants.pension_employee_rate
        );
        const currentBonusEmploymentInsurance = this.calculateEmploymentInsurance(
            currentBonusAnnual, 
            isEmployee
        );

        // 賞与社会保険料合計（現行）
        const currentBonusInsuranceTotal = currentBonusHealthInsurance.total + currentBonusPensionInsurance + currentBonusEmploymentInsurance;

        // 年間社会保険料合計（現行） = (K11*12) + K15
        const currentAnnualSocialInsurance = currentMonthlyInsuranceTotal * 12 + currentBonusInsuranceTotal;

        // 年収と課税所得（現行）
        const currentAnnualIncome = currentMonthlySalary * 12 + currentBonusAnnual;
        const currentEmploymentDeduction = this.calculateEmploymentIncomeDeduction(currentAnnualIncome);
        const currentResidentTaxDeduction = this.calculateResidentTaxDeduction(currentAnnualIncome);
        
        // 合計所得金額（給与所得控除後の金額）
        const currentTotalIncome = currentAnnualIncome - currentEmploymentDeduction;
        
        // 基礎控除（合計所得金額に応じて変動）
        const currentBasicDeduction = this.calculateBasicDeduction(currentTotalIncome);
        const currentResidentBasicDeduction = this.calculateResidentBasicDeduction(currentTotalIncome);
        
        // 所得税の課税所得（2025年年末調整基準の基礎控除を適用）
        const currentIncomeTaxableIncome = Math.max(
            currentTotalIncome - currentAnnualSocialInsurance - currentBasicDeduction - (spouseDeduction ? 380000 : 0),
            0
        );
        // 住民税の課税所得（基礎控除43万円固定）
        const currentResidentTaxableIncome = Math.max(
            currentTotalIncome - currentAnnualSocialInsurance - currentResidentBasicDeduction - (spouseDeduction ? 330000 : 0),
            0
        );
        
        const currentIncomeTax = this.calculateIncomeTax(currentIncomeTaxableIncome);
        const currentResidentTax = this.calculateResidentTax(currentResidentTaxableIncome);

        // === 積立後の計算 ===
        const afterMonthlySalary = monthlySalary + commuteAllowance - monthlySavings;
        const afterHealthGrade = this.getStandardMonthlyRemuneration(
            afterMonthlySalary, 
            this.data.health_grades
        );
        const afterPensionGrade = this.getStandardMonthlyRemuneration(
            afterMonthlySalary, 
            this.data.pension_grades
        );

        const afterHealthInsurance = this.calculateHealthInsurance(
            afterHealthGrade.standard, 
            kenpoRate, 
            age
        );
        const afterPensionInsurance = this.calculatePensionInsurance(
            afterPensionGrade.standard
        );
        const afterEmploymentInsurance = this.calculateEmploymentInsurance(
            afterMonthlySalary, 
            isEmployee
        );

        // 月額社会保険料合計（積立後） = F12 + I12 + J12
        const afterMonthlyInsuranceTotal = afterHealthInsurance.total + afterPensionInsurance + afterEmploymentInsurance;

        // 賞与の計算（積立後）
        const afterBonusAnnual = (bonusAmount - bonusSavings) * bonusCount;
        const afterBonusStandard = this.calculateStandardBonus(afterBonusAnnual);
        
        const afterBonusHealthInsurance = this.calculateHealthInsurance(
            afterBonusStandard.health, 
            kenpoRate, 
            age
        );
        const afterBonusPensionInsurance = Math.floor(
            afterBonusStandard.pension * this.constants.pension_employee_rate
        );
        const afterBonusEmploymentInsurance = this.calculateEmploymentInsurance(
            afterBonusAnnual, 
            isEmployee
        );

        // 賞与社会保険料合計（積立後）
        const afterBonusInsuranceTotal = afterBonusHealthInsurance.total + afterBonusPensionInsurance + afterBonusEmploymentInsurance;

        // 年間社会保険料合計（積立後） = (K12*12) + K16
        const afterAnnualSocialInsurance = afterMonthlyInsuranceTotal * 12 + afterBonusInsuranceTotal;

        // 年収と課税所得（積立後）
        const afterAnnualIncome = afterMonthlySalary * 12 + afterBonusAnnual;
        const afterEmploymentDeduction = this.calculateEmploymentIncomeDeduction(afterAnnualIncome);
        const afterResidentTaxDeduction = this.calculateResidentTaxDeduction(afterAnnualIncome);
        
        // 合計所得金額（給与所得控除後の金額）
        const afterTotalIncome = afterAnnualIncome - afterEmploymentDeduction;
        
        // 基礎控除（合計所得金額に応じて変動）
        const afterBasicDeduction = this.calculateBasicDeduction(afterTotalIncome);
        const afterResidentBasicDeduction = this.calculateResidentBasicDeduction(afterTotalIncome);
        
        // 所得税の課税所得（2025年年末調整基準の基礎控除を適用）
        const afterIncomeTaxableIncome = Math.max(
            afterTotalIncome - afterAnnualSocialInsurance - afterBasicDeduction - (spouseDeduction ? 380000 : 0),
            0
        );
        // 住民税の課税所得（基礎控除43万円固定）
        const afterResidentTaxableIncome = Math.max(
            afterTotalIncome - afterAnnualSocialInsurance - afterResidentBasicDeduction - (spouseDeduction ? 330000 : 0),
            0
        );
        
        const afterIncomeTax = this.calculateIncomeTax(afterIncomeTaxableIncome);
        const afterResidentTax = this.calculateResidentTax(afterResidentTaxableIncome);

        // 年間選択額（本人負担）
        const annualSavings = monthlySavings * 12 + bonusSavings * bonusCount;
        
        // 年間会社負担額（社員区分により変動）
        let annualCompanyContribution = 0;
        if (employeeType === 'ドライバー職') {
            // ドライバー職の場合
            if (monthlySavings < 5000) {
                annualCompanyContribution = 2000 * 12; // 月額2,000円
            } else {
                annualCompanyContribution = 3000 * 12; // 月額3,000円
            }
        } else {
            // 総合職・一般職の場合
            annualCompanyContribution = 0;
        }

        // 手取り額の計算
        const currentTakeHome = currentAnnualIncome - currentAnnualSocialInsurance - currentIncomeTax - currentResidentTax;
        const afterTakeHome = afterAnnualIncome - afterAnnualSocialInsurance - afterIncomeTax - afterResidentTax;

        // 実質負担額（社会保険料と税金の軽減額）
        const socialInsuranceSaving = currentAnnualSocialInsurance - afterAnnualSocialInsurance;
        const taxSaving = (currentIncomeTax + currentResidentTax) - (afterIncomeTax + afterResidentTax);
        const actualCost = annualSavings - socialInsuranceSaving - taxSaving;

        // 退職までの年数
        const yearsToRetirement = Math.max(retirementAge - age, 0);

        // 簡易的な給付額試算（複利計算）
        const interestRate = 0.007; // 0.7%
        let estimatedBenefit = 0;
        for (let year = 1; year <= yearsToRetirement; year++) {
            const yearlyContribution = annualSavings + annualCompanyContribution;
            estimatedBenefit = (estimatedBenefit + yearlyContribution) * (1 + interestRate);
        }

        return {
            age,
            yearsToRetirement,
            current: {
                monthlySalary: currentMonthlySalary,
                healthGrade: currentHealthGrade,
                pensionGrade: currentPensionGrade,
                monthlyInsurance: {
                    health: currentHealthInsurance.total,  // 健康保険・介護保険の合計
                    pension: currentPensionInsurance,
                    employment: currentEmploymentInsurance,
                    total: currentMonthlyInsuranceTotal
                },
                bonusAnnual: currentBonusAnnual,
                bonusInsurance: {
                    health: currentBonusHealthInsurance.total,
                    pension: currentBonusPensionInsurance,
                    employment: currentBonusEmploymentInsurance,
                    total: currentBonusInsuranceTotal
                },
                annualIncome: currentAnnualIncome,
                annualSocialInsurance: currentAnnualSocialInsurance,
                incomeTaxableIncome: currentIncomeTaxableIncome,
                residentTaxableIncome: currentResidentTaxableIncome,
                incomeTax: currentIncomeTax,
                residentTax: currentResidentTax,
                takeHome: currentTakeHome
            },
            after: {
                monthlySalary: afterMonthlySalary,
                healthGrade: afterHealthGrade,
                pensionGrade: afterPensionGrade,
                monthlyInsurance: {
                    health: afterHealthInsurance.total,  // 健康保険・介護保険の合計
                    pension: afterPensionInsurance,
                    employment: afterEmploymentInsurance,
                    total: afterMonthlyInsuranceTotal
                },
                bonusAnnual: afterBonusAnnual,
                bonusInsurance: {
                    health: afterBonusHealthInsurance.total,
                    pension: afterBonusPensionInsurance,
                    employment: afterBonusEmploymentInsurance,
                    total: afterBonusInsuranceTotal
                },
                annualIncome: afterAnnualIncome,
                annualSocialInsurance: afterAnnualSocialInsurance,
                incomeTaxableIncome: afterIncomeTaxableIncome,
                residentTaxableIncome: afterResidentTaxableIncome,
                incomeTax: afterIncomeTax,
                residentTax: afterResidentTax,
                takeHome: afterTakeHome
            },
            savings: {
                annualSavings: annualSavings,
                annualCompanyContribution: annualCompanyContribution,
                socialInsuranceSaving: socialInsuranceSaving,
                taxSaving: taxSaving,
                actualCost: actualCost,
                estimatedBenefit: Math.floor(estimatedBenefit)
            }
        };
    }
}
