// 選択制確定給付企業年金シミュレーター - データ（修正版 v3）
const PENSION_DATA = {
  "kenpo_rates": [
    {
      "prefecture": "北海道",
      "min_wage": 1075,
      "rate": 0.1031
    },
    {
      "prefecture": "青　 森",
      "min_wage": 1029,
      "rate": 0.0985
    },
    {
      "prefecture": "岩　 手",
      "min_wage": 1031,
      "rate": 0.0962
    },
    {
      "prefecture": "宮　 城",
      "min_wage": 1038,
      "rate": 0.1011
    },
    {
      "prefecture": "秋　 田",
      "min_wage": 1031,
      "rate": 0.1001
    },
    {
      "prefecture": "山　 形",
      "min_wage": 1032,
      "rate": 0.0975
    },
    {
      "prefecture": "福　 島",
      "min_wage": 1033,
      "rate": 0.0962
    },
    {
      "prefecture": "茨　 城",
      "min_wage": 1074,
      "rate": 0.0967
    },
    {
      "prefecture": "栃　 木",
      "min_wage": 1068,
      "rate": 0.0982
    },
    {
      "prefecture": "群　 馬",
      "min_wage": 1063,
      "rate": 0.0977
    },
    {
      "prefecture": "埼　 玉",
      "min_wage": 1141,
      "rate": 0.0976
    },
    {
      "prefecture": "千　 葉",
      "min_wage": 1140,
      "rate": 0.0979
    },
    {
      "prefecture": "東　 京",
      "min_wage": 1226,
      "rate": 0.0991
    },
    {
      "prefecture": "神奈川",
      "min_wage": 1225,
      "rate": 0.0992
    },
    {
      "prefecture": "新　 潟",
      "min_wage": 1050,
      "rate": 0.0955
    },
    {
      "prefecture": "富　 山",
      "min_wage": 1062,
      "rate": 0.0965
    },
    {
      "prefecture": "石　 川",
      "min_wage": 1054,
      "rate": 0.0988
    },
    {
      "prefecture": "福　 井",
      "min_wage": 1053,
      "rate": 0.0994
    },
    {
      "prefecture": "山　 梨",
      "min_wage": 1052,
      "rate": 0.0989
    },
    {
      "prefecture": "長　 野",
      "min_wage": 1061,
      "rate": 0.0969
    },
    {
      "prefecture": "岐　 阜",
      "min_wage": 1065,
      "rate": 0.0993
    },
    {
      "prefecture": "静　 岡",
      "min_wage": 1097,
      "rate": 0.098
    },
    {
      "prefecture": "愛 　知",
      "min_wage": 1140,
      "rate": 0.1003
    },
    {
      "prefecture": "三　 重",
      "min_wage": 1087,
      "rate": 0.0999
    },
    {
      "prefecture": "滋 　賀",
      "min_wage": 1080,
      "rate": 0.0997
    },
    {
      "prefecture": "京 　都",
      "min_wage": 1122,
      "rate": 0.1003
    },
    {
      "prefecture": "大　 阪",
      "min_wage": 1177,
      "rate": 0.1024
    },
    {
      "prefecture": "兵　 庫",
      "min_wage": 1116,
      "rate": 0.1016
    },
    {
      "prefecture": "奈　 良",
      "min_wage": 1051,
      "rate": 0.1002
    },
    {
      "prefecture": "和歌山",
      "min_wage": 1045,
      "rate": 0.1019
    },
    {
      "prefecture": "鳥　 取",
      "min_wage": 1030,
      "rate": 0.0993
    },
    {
      "prefecture": "島　 根",
      "min_wage": 1033,
      "rate": 0.0994
    },
    {
      "prefecture": "岡　 山",
      "min_wage": 1047,
      "rate": 0.1017
    },
    {
      "prefecture": "広　 島",
      "min_wage": 1085,
      "rate": 0.0997
    },
    {
      "prefecture": "山　 口",
      "min_wage": 1043,
      "rate": 0.1036
    },
    {
      "prefecture": "徳　 島",
      "min_wage": 1046,
      "rate": 0.1047
    },
    {
      "prefecture": "香　 川",
      "min_wage": 1036,
      "rate": 0.1021
    },
    {
      "prefecture": "愛　 媛",
      "min_wage": 1033,
      "rate": 0.1018
    },
    {
      "prefecture": "高　 知",
      "min_wage": 1023,
      "rate": 0.1013
    },
    {
      "prefecture": "福　 岡",
      "min_wage": 1057,
      "rate": 0.1031
    },
    {
      "prefecture": "佐　 賀",
      "min_wage": 1030,
      "rate": 0.1078
    },
    {
      "prefecture": "長　 崎",
      "min_wage": 1031,
      "rate": 0.1041
    },
    {
      "prefecture": "熊　 本",
      "min_wage": 1034,
      "rate": 0.1012
    },
    {
      "prefecture": "大　 分",
      "min_wage": 1035,
      "rate": 0.1025
    },
    {
      "prefecture": "宮 　崎",
      "min_wage": 1023,
      "rate": 0.1009
    },
    {
      "prefecture": "鹿児島",
      "min_wage": 1026,
      "rate": 0.1031
    },
    {
      "prefecture": "沖　 縄",
      "min_wage": 1023,
      "rate": 0.0944
    }
  ],
  "health_grades": [
    {
      "grade": 1,
      "min": 0,
      "max": 63000,
      "standard": 58000
    },
    {
      "grade": 2,
      "min": 63000,
      "max": 73000,
      "standard": 68000
    },
    {
      "grade": 3,
      "min": 73000,
      "max": 83000,
      "standard": 78000
    },
    {
      "grade": 4,
      "min": 83000,
      "max": 93000,
      "standard": 88000
    },
    {
      "grade": 5,
      "min": 93000,
      "max": 101000,
      "standard": 98000
    },
    {
      "grade": 6,
      "min": 101000,
      "max": 107000,
      "standard": 104000
    },
    {
      "grade": 7,
      "min": 107000,
      "max": 114000,
      "standard": 110000
    },
    {
      "grade": 8,
      "min": 114000,
      "max": 122000,
      "standard": 118000
    },
    {
      "grade": 9,
      "min": 122000,
      "max": 130000,
      "standard": 126000
    },
    {
      "grade": 10,
      "min": 130000,
      "max": 138000,
      "standard": 134000
    },
    {
      "grade": 11,
      "min": 138000,
      "max": 146000,
      "standard": 142000
    },
    {
      "grade": 12,
      "min": 146000,
      "max": 155000,
      "standard": 150000
    },
    {
      "grade": 13,
      "min": 155000,
      "max": 165000,
      "standard": 160000
    },
    {
      "grade": 14,
      "min": 165000,
      "max": 175000,
      "standard": 170000
    },
    {
      "grade": 15,
      "min": 175000,
      "max": 185000,
      "standard": 180000
    },
    {
      "grade": 16,
      "min": 185000,
      "max": 195000,
      "standard": 190000
    },
    {
      "grade": 17,
      "min": 195000,
      "max": 210000,
      "standard": 200000
    },
    {
      "grade": 18,
      "min": 210000,
      "max": 230000,
      "standard": 220000
    },
    {
      "grade": 19,
      "min": 230000,
      "max": 250000,
      "standard": 240000
    },
    {
      "grade": 20,
      "min": 250000,
      "max": 270000,
      "standard": 260000
    },
    {
      "grade": 21,
      "min": 270000,
      "max": 290000,
      "standard": 280000
    },
    {
      "grade": 22,
      "min": 290000,
      "max": 310000,
      "standard": 300000
    },
    {
      "grade": 23,
      "min": 310000,
      "max": 330000,
      "standard": 320000
    },
    {
      "grade": 24,
      "min": 330000,
      "max": 350000,
      "standard": 340000
    },
    {
      "grade": 25,
      "min": 350000,
      "max": 370000,
      "standard": 360000
    },
    {
      "grade": 26,
      "min": 370000,
      "max": 395000,
      "standard": 380000
    },
    {
      "grade": 27,
      "min": 395000,
      "max": 425000,
      "standard": 410000
    },
    {
      "grade": 28,
      "min": 425000,
      "max": 455000,
      "standard": 440000
    },
    {
      "grade": 29,
      "min": 455000,
      "max": 485000,
      "standard": 470000
    },
    {
      "grade": 30,
      "min": 485000,
      "max": 515000,
      "standard": 500000
    },
    {
      "grade": 31,
      "min": 515000,
      "max": 545000,
      "standard": 530000
    },
    {
      "grade": 32,
      "min": 545000,
      "max": 575000,
      "standard": 560000
    },
    {
      "grade": 33,
      "min": 575000,
      "max": 605000,
      "standard": 590000
    },
    {
      "grade": 34,
      "min": 605000,
      "max": 635000,
      "standard": 620000
    },
    {
      "grade": 35,
      "min": 635000,
      "max": 665000,
      "standard": 650000
    },
    {
      "grade": 36,
      "min": 665000,
      "max": 695000,
      "standard": 680000
    },
    {
      "grade": 37,
      "min": 695000,
      "max": 730000,
      "standard": 710000
    },
    {
      "grade": 38,
      "min": 730000,
      "max": 770000,
      "standard": 750000
    },
    {
      "grade": 39,
      "min": 770000,
      "max": 810000,
      "standard": 790000
    },
    {
      "grade": 40,
      "min": 810000,
      "max": 855000,
      "standard": 830000
    },
    {
      "grade": 41,
      "min": 855000,
      "max": 905000,
      "standard": 880000
    },
    {
      "grade": 42,
      "min": 905000,
      "max": 955000,
      "standard": 930000
    },
    {
      "grade": 43,
      "min": 955000,
      "max": 1005000,
      "standard": 980000
    },
    {
      "grade": 44,
      "min": 1005000,
      "max": 1055000,
      "standard": 1030000
    },
    {
      "grade": 45,
      "min": 1055000,
      "max": 1115000,
      "standard": 1090000
    },
    {
      "grade": 46,
      "min": 1115000,
      "max": 1175000,
      "standard": 1150000
    },
    {
      "grade": 47,
      "min": 1175000,
      "max": 1235000,
      "standard": 1210000
    },
    {
      "grade": 48,
      "min": 1235000,
      "max": 1295000,
      "standard": 1270000
    },
    {
      "grade": 49,
      "min": 1295000,
      "max": 1355000,
      "standard": 1330000
    },
    {
      "grade": 50,
      "min": 1355000,
      "max": 999999999,
      "standard": 1390000
    }
  ],
  "pension_grades": [
    {
      "grade": 1,
      "min": 88000,
      "max": 93000,
      "standard": 88000
    },
    {
      "grade": 2,
      "min": 93000,
      "max": 101000,
      "standard": 98000
    },
    {
      "grade": 3,
      "min": 101000,
      "max": 107000,
      "standard": 104000
    },
    {
      "grade": 4,
      "min": 107000,
      "max": 114000,
      "standard": 110000
    },
    {
      "grade": 5,
      "min": 114000,
      "max": 122000,
      "standard": 118000
    },
    {
      "grade": 6,
      "min": 122000,
      "max": 130000,
      "standard": 126000
    },
    {
      "grade": 7,
      "min": 130000,
      "max": 138000,
      "standard": 134000
    },
    {
      "grade": 8,
      "min": 138000,
      "max": 146000,
      "standard": 142000
    },
    {
      "grade": 9,
      "min": 146000,
      "max": 155000,
      "standard": 150000
    },
    {
      "grade": 10,
      "min": 155000,
      "max": 165000,
      "standard": 160000
    },
    {
      "grade": 11,
      "min": 165000,
      "max": 175000,
      "standard": 170000
    },
    {
      "grade": 12,
      "min": 175000,
      "max": 185000,
      "standard": 180000
    },
    {
      "grade": 13,
      "min": 185000,
      "max": 195000,
      "standard": 190000
    },
    {
      "grade": 14,
      "min": 195000,
      "max": 210000,
      "standard": 200000
    },
    {
      "grade": 15,
      "min": 210000,
      "max": 230000,
      "standard": 220000
    },
    {
      "grade": 16,
      "min": 230000,
      "max": 250000,
      "standard": 240000
    },
    {
      "grade": 17,
      "min": 250000,
      "max": 270000,
      "standard": 260000
    },
    {
      "grade": 18,
      "min": 270000,
      "max": 290000,
      "standard": 280000
    },
    {
      "grade": 19,
      "min": 290000,
      "max": 310000,
      "standard": 300000
    },
    {
      "grade": 20,
      "min": 310000,
      "max": 330000,
      "standard": 320000
    },
    {
      "grade": 21,
      "min": 330000,
      "max": 350000,
      "standard": 340000
    },
    {
      "grade": 22,
      "min": 350000,
      "max": 370000,
      "standard": 360000
    },
    {
      "grade": 23,
      "min": 370000,
      "max": 395000,
      "standard": 380000
    },
    {
      "grade": 24,
      "min": 395000,
      "max": 425000,
      "standard": 410000
    },
    {
      "grade": 25,
      "min": 425000,
      "max": 455000,
      "standard": 440000
    },
    {
      "grade": 26,
      "min": 455000,
      "max": 485000,
      "standard": 470000
    },
    {
      "grade": 27,
      "min": 485000,
      "max": 515000,
      "standard": 500000
    },
    {
      "grade": 28,
      "min": 515000,
      "max": 545000,
      "standard": 530000
    },
    {
      "grade": 29,
      "min": 545000,
      "max": 575000,
      "standard": 560000
    },
    {
      "grade": 30,
      "min": 575000,
      "max": 605000,
      "standard": 590000
    },
    {
      "grade": 31,
      "min": 605000,
      "max": 635000,
      "standard": 620000
    },
    {
      "grade": 32,
      "min": 635000,
      "max": 999999999,
      "standard": 650000
    }
  ],
  "tax_brackets": [
    {
      "min": 0,
      "max": 1950001,
      "rate": 0.05,
      "deduction": 0
    },
    {
      "min": 1950001,
      "max": 3300001,
      "rate": 0.1,
      "deduction": 97500
    },
    {
      "min": 3300001,
      "max": 6950001,
      "rate": 0.2,
      "deduction": 427500
    },
    {
      "min": 6950001,
      "max": 9000001,
      "rate": 0.23,
      "deduction": 636000
    },
    {
      "min": 9000001,
      "max": 18000001,
      "rate": 0.33,
      "deduction": 1536000
    },
    {
      "min": 18000001,
      "max": 40000001,
      "rate": 0.4,
      "deduction": 2796000
    },
    {
      "min": 40000001,
      "max": 999999999,
      "rate": 0.45,
      "deduction": 4796000
    }
  ],
  "constants": {
    "pension_rate": 0.183,
    "pension_employee_rate": 0.0915,
    "kaigo_rate": 0.0159,
    "kaigo_employee_rate": 0.00795,
    "employment_rate": 0.0145,
    "employment_employee_rate": 0.0055,
    "kaigo_age_start": 40
    // "company_contribution": 5000 // ※使用停止：社員区分により変動するため、計算ロジック内で処理
  }
  // "employment_deduction_table": [ // ※使用停止：給与所得控除は計算ロジック内で動的に計算
  //   {
  //     "min": 0,
  //     "max": 1320000,
  //     "income_tax_deduction": 950000,
  //     "resident_tax_deduction": 430000
  //   },
  //   {
  //     "min": 1320001,
  //     "max": 3360000,
  //     "income_tax_deduction": 880000,
  //     "resident_tax_deduction": 430000
  //   },
  //   {
  //     "min": 3360001,
  //     "max": 4890000,
  //     "income_tax_deduction": 680000,
  //     "resident_tax_deduction": 430000
  //   },
  //   {
  //     "min": 4890001,
  //     "max": 6550000,
  //     "income_tax_deduction": 630000,
  //     "resident_tax_deduction": 430000
  //   },
  //   {
  //     "min": 6550001,
  //     "max": 23500000,
  //     "income_tax_deduction": 580000,
  //     "resident_tax_deduction": 430000
  //   },
  //   {
  //     "min": 23500001,
  //     "max": 24000000,
  //     "income_tax_deduction": 480000,
  //     "resident_tax_deduction": 430000
  //   },
  //   {
  //     "min": 24000001,
  //     "max": 24500000,
  //     "income_tax_deduction": 320000,
  //     "resident_tax_deduction": 290000
  //   },
  //   {
  //     "min": 24500001,
  //     "max": 25000000,
  //     "income_tax_deduction": 160000,
  //     "resident_tax_deduction": 150000
  //   },
  //   {
  //     "min": 25000001,
  //     "max": 999999999,
  //     "income_tax_deduction": 0,
  //     "resident_tax_deduction": 0
  //   }
  // ]
};
