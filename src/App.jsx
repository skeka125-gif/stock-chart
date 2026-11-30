import { useState, useMemo } from "react";

const STOCKS = [
  {
    name: "엔비디아", ticker: "NVDA", color: "#76B900", startWeek: 1, firstPrice: 157.79,
    data: [
      {w:1,eval:175.51,avg:187.30,cur:181.51},{w:2,eval:187.96,avg:187.06,cur:174.83},{w:3,eval:215.00,avg:185.93,cur:180.80},
      {w:4,eval:246.87,avg:185.89,cur:190.33},{w:5,eval:264.77,avg:186.05,cur:188.65},{w:6,eval:278.68,avg:186.28,cur:184.67},
      {w:7,eval:301.01,avg:186.09,cur:186.03},{w:8,eval:324.15,avg:185.73,cur:187.48},{w:9,eval:350.21,avg:185.98,cur:190.93},
      {w:10,eval:360.00,avg:185.79,cur:185.22},{w:11,eval:373.96,avg:186.12,cur:182.64},{w:12,eval:408.83,avg:186.05,cur:189.82},
      {w:13,eval:399.92,avg:186.38,cur:177.19},{w:14,eval:421.01,avg:186.11,cur:177.82},{w:15,eval:446.66,avg:185.89,cur:180.25},
      {w:16,eval:446.40,avg:185.77,cur:172.58},{w:17,eval:452.18,avg:185.45,cur:167.52},{w:18,eval:499.49,avg:184.88,cur:177.39},
      {w:19,eval:552.06,avg:184.69,cur:188.63},{w:20,eval:611.27,avg:184.94,cur:201.68},{w:21,eval:652.05,avg:185.42,cur:208.27},{w:22,eval:640.16,avg:186.15,cur:198.45},{w:23,eval:715.62,avg:186.59,cur:215.20},{w:24,eval:769.67,avg:187.49,cur:225.32},{w:25,eval:754.79,avg:188.41,cur:215.33},{w:26,eval:759.85,avg:189.06,cur:211.14},{w:27,eval:756.88,avg:189.79,cur:205.10},{w:28,eval:778.11,avg:190.23,cur:205.19},{w:29,eval:813.06,avg:190.55,cur:210.69},{w:30,eval:769.36,avg:191.02,cur:192.53},{w:31,eval:792.51,avg:191.09,cur:194.83},{w:32,eval:887.85,avg:191.34,cur:210.96},{w:33,eval:874.16,avg:191.69,cur:202.81},{w:34,eval:912.48,avg:192.05,cur:206.84},{w:35,eval:897.76,avg:192.13,cur:200.75},{w:36,eval:1014.12,avg:192.40,cur:223.96},{w:37,eval:1031.61,avg:192.77,cur:225.16},{w:38,eval:995.44,avg:193.09,cur:214.72},{w:39,eval:1020.62,avg:193.37,cur:217.55},{w:40,eval:1093.06,avg:193.71,cur:230.36},{w:41,eval:1047.45,avg:194.05,cur:218.29},{w:42,eval:1084.02,avg:194.15,cur:222.27},{w:43,eval:1105.57,avg:194.64,cur:225.07},{w:44,eval:1167.28,avg:195.04,cur:235.41},{w:45,eval:1148.56,avg:195.45,cur:229.28},{w:46,eval:1084.17,avg:195.74,cur:214.13},{w:47,eval:1079.82,avg:195.96,cur:210.96},{w:48,eval:1058.97,avg:196.15,cur:204.64},{w:49,eval:976.87,avg:196.23,cur:186.64},{w:50,eval:863.80,avg:195.88,cur:162.85},{w:51,eval:668.97,avg:195.72,cur:125.53},{w:52,eval:801.98,avg:195.72,cur:150.49}
    ]
  },
  {
    name: "AMD", ticker: "AMD", color: "#ED1C24", startWeek: 1, firstPrice: 209.80,
    data: [
      {w:1,eval:68.90,avg:221.25,cur:217.84},{w:2,eval:85.60,avg:221.34,cur:210.57},{w:3,eval:106.96,avg:219.24,cur:213.22},
      {w:4,eval:127.72,avg:218.58,cur:214.78},{w:5,eval:153.52,avg:218.11,cur:223.24},{w:6,eval:158.25,avg:218.02,cur:202.98},
      {w:7,eval:202.61,avg:217.17,cur:231.60},{w:8,eval:249.10,avg:218.70,cur:259.43},{w:9,eval:245.62,avg:221.45,cur:236.50},
      {w:10,eval:234.59,avg:221.88,cur:208.23},{w:11,eval:252.58,avg:221.44,cur:207.12},{w:12,eval:263.92,avg:219.70,cur:200.15},
      {w:13,eval:283.59,avg:218.62,cur:200.21},{w:14,eval:292.42,avg:216.93,cur:192.43},{w:15,eval:313.26,avg:215.84,cur:193.39},
      {w:16,eval:343.15,avg:214.72,cur:199.35},{w:17,eval:366.75,avg:214.57,cur:201.99},{w:18,eval:415.92,avg:214.18,cur:217.50},
      {w:19,eval:490.14,avg:214.74,cur:245.04},{w:20,eval:579.24,avg:216.05,cur:278.39},{w:21,eval:748.05,avg:218.30,cur:347.81},{w:22,eval:797.51,avg:221.29,cur:360.54},{w:23,eval:1031.07,avg:224.91,cur:455.19},{w:24,eval:979.54,avg:229.23,cur:424.10},{w:25,eval:1101.42,avg:233.21,cur:467.51},{w:26,eval:1236.77,avg:237.61,cur:516.10},{w:27,eval:1135.59,avg:242.06,cur:466.38},{w:28,eval:1267.53,avg:246.34,cur:511.57},{w:29,eval:1345.58,avg:249.34,cur:537.37},{w:30,eval:1333.31,avg:255.18,cur:521.58},{w:31,eval:1337.31,avg:258.00,cur:517.82},{w:32,eval:1469.11,avg:263.65,cur:557.89},{w:33,eval:1325.42,avg:267.53,cur:495.76},{w:34,eval:1416.17,avg:271.35,cur:521.95},{w:35,eval:1303.88,avg:273.23,cur:476.15},{w:36,eval:1335.66,avg:275.11,cur:483.36},{w:37,eval:1433.96,avg:277.00,cur:514.39},{w:38,eval:1331.03,avg:278.81,cur:473.25},{w:39,eval:1321.27,avg:280.55,cur:465.58},{w:40,eval:1367.62,avg:282.20,cur:477.57},{w:41,eval:1490.20,avg:284.05,cur:516.13},{w:42,eval:1634.91,avg:284.72,cur:559.82},{w:43,eval:1849.39,avg:288.12,cur:630.63},{w:44,eval:1878.64,avg:290.30,cur:637.03},{w:45,eval:1804.95,avg:292.46,cur:608.10},{w:46,eval:1580.46,avg:294.43,cur:528.75},{w:47,eval:1556.32,avg:296.22,cur:516.79},{w:48,eval:1531.60,avg:297.96,cur:504.80},{w:49,eval:1373.56,avg:299.47,cur:449.04},{w:50,eval:1645.97,avg:301.11,cur:534.06},{w:51,eval:1311.30,avg:301.64,cur:424.39},{w:52,eval:1311.77,avg:301.64,cur:424.54}
    ]
  },
  {
    name: "알파벳A", ticker: "GOOGL", color: "#4285F4", startWeek: 2, firstPrice: 320.70,
    data: [
      {w:2,eval:19.44,avg:317.77,cur:309.03},{w:3,eval:39.49,avg:310.79,cur:306.90},{w:4,eval:60.50,avg:310.51,cur:313.15},
      {w:5,eval:80.98,avg:311.02,cur:314.83},{w:6,eval:105.03,avg:312.52,cur:328.24},{w:7,eval:125.48,avg:315.28,cur:329.68},
      {w:8,eval:145.05,avg:316.16,cur:327.59},{w:9,eval:169.81,avg:318.17,cur:337.68},{w:10,eval:181.21,avg:320.35,cur:322.52},
      {w:11,eval:190.70,avg:320.38,cur:305.44},{w:12,eval:217.35,avg:318.50,cur:314.98},{w:13,eval:234.97,avg:318.11,cur:311.76},
      {w:14,eval:244.62,avg:316.97,cur:298.52},{w:15,eval:267.72,avg:315.82,cur:302.28},{w:16,eval:283.96,avg:315.27,cur:298.73},
      {w:17,eval:279.17,avg:314.14,cur:274.34},{w:18,eval:321.77,avg:312.20,cur:295.77},
      {w:19,eval:365.75,avg:311.93,cur:317.24},{w:20,eval:415.01,avg:312.53,cur:341.68},{w:21,eval:438.70,avg:313.70,cur:344.40},{w:22,eval:513.45,avg:315.16,cur:385.69},{w:23,eval:554.20,avg:317.88,cur:400.80},{w:24,eval:568.80,avg:320.56,cur:396.78},{w:25,eval:568.33,avg:323.12,cur:382.97},{w:26,eval:584.01,avg:325.29,cur:380.34},{w:27,eval:585.82,avg:326.78,cur:368.53},{w:28,eval:592.58,avg:328.03,cur:359.68},{w:29,eval:620.33,avg:328.93,cur:368.03},{w:30,eval:595.78,avg:329.81,cur:337.39},{w:31,eval:649.82,avg:330.31,cur:359.91},{w:32,eval:672.76,avg:331.48,cur:357.18},{w:33,eval:673.67,avg:332.18,cur:346.77},{w:34,eval:640.80,avg:332.47,cur:319.74},{w:35,eval:726.49,avg:332.51,cur:356.13},{w:36,eval:734.24,avg:333.09,cur:354.30},{w:37,eval:728.74,avg:333.34,cur:345.90},{w:38,eval:738.52,avg:333.49,cur:344.82},{w:39,eval:754.32,avg:333.69,cur:346.59},{w:40,eval:748.61,avg:333.77,cur:338.46},{w:41,eval:760.85,avg:333.77,cur:338.50},{w:42,eval:802.46,avg:333.85,cur:349.54},{w:43,eval:797.47,avg:334.22,cur:343.92},{w:44,eval:808.11,avg:334.37,cur:343.70},{w:45,eval:838.96,avg:334.56,cur:351.66},{w:46,eval:824.12,avg:334.82,cur:340.59},{w:47,eval:786.35,avg:334.79,cur:320.21},{w:48,eval:698.15,avg:334.35,cur:279.84},{w:49,eval:722.33,avg:333.58,cur:284.78},{w:50,eval:762.22,avg:332.98,cur:295.77},{w:51,eval:687.34,avg:332.74,cur:265.29},{w:52,eval:712.39,avg:332.74,cur:274.96}
    ]
  },
  {
    name: "SPY", ticker: "SPY", color: "#FFD700", startWeek: 1, firstPrice: 644.00,
    data: [
      {w:1,eval:204.38,avg:669.46,cur:684.33},{w:2,eval:223.31,avg:670.79,cur:681.07},{w:3,eval:242.91,avg:671.63,cur:679.91},
      {w:4,eval:266.49,avg:672.67,cur:689.62},{w:5,eval:283.61,avg:673.66,cur:682.49},{w:6,eval:308.23,avg:674.77,cur:693.39},
      {w:7,eval:327.15,avg:675.74,cur:690.97},{w:8,eval:346.21,avg:676.07,cur:688.54},{w:9,eval:367.48,avg:677.10,cur:691.28},
      {w:10,eval:386.72,avg:677.84,cur:689.93},{w:11,eval:401.39,avg:678.42,cur:680.99},{w:12,eval:426.09,avg:678.79,cur:689.43},
      {w:13,eval:443.85,avg:679.26,cur:685.99},{w:14,eval:454.76,avg:679.35,cur:672.38},{w:15,eval:467.67,avg:678.98,cur:662.29},
      {w:16,eval:475.73,avg:678.60,cur:646.40},{w:17,eval:485.91,avg:677.81,cur:634.09},{w:18,eval:522.87,avg:676.55,cur:655.83},
      {w:19,eval:562.08,avg:676.18,cur:679.46},{w:20,eval:608.16,avg:676.50,cur:710.14},{w:21,eval:631.53,avg:677.53,cur:713.94},{w:22,eval:657.70,avg:678.58,cur:720.65},{w:23,eval:693.52,avg:679.94,cur:737.62},{w:24,eval:714.99,avg:681.56,cur:739.17},{w:25,eval:741.44,avg:683.09,cur:745.64},{w:26,eval:772.35,avg:684.86,cur:756.48},{w:27,eval:772.50,avg:686.66,cur:737.55},{w:28,eval:797.96,avg:688.04,cur:741.75},{w:29,eval:817.22,avg:689.12,cur:746.74},{w:30,eval:825.30,avg:690.87,cur:728.99},{w:31,eval:857.23,avg:691.69,cur:744.78},{w:32,eval:897.16,avg:693.47,cur:754.95},{w:33,eval:904.06,avg:694.79,cur:743.29},{w:34,eval:919.58,avg:695.91,cur:738.93},{w:35,eval:941.75,avg:696.48,cur:747.03},{w:36,eval:986.91,avg:697.34,cur:773.26},{w:37,eval:1002.85,avg:698.27,cur:776.34},{w:38,eval:1001.05,avg:699.13,cur:765.72},{w:39,eval:1017.82,avg:699.93,cur:769.35},{w:40,eval:1030.96,avg:700.72,cur:770.19},{w:41,eval:1035.03,avg:701.47,cur:764.29},{w:42,eval:1048.57,avg:701.70,cur:761.69},{w:43,eval:1069.85,avg:702.89,cur:771.35},{w:44,eval:1077.48,avg:703.63,cur:768.98},{w:45,eval:1102.98,avg:704.40,cur:778.57},{w:46,eval:1093.09,avg:705.15,cur:763.25},{w:47,eval:1100.28,avg:705.81,cur:759.97},{w:48,eval:1105.98,avg:706.44,cur:755.72},{w:49,eval:1087.74,avg:706.97,cur:735.29},{w:50,eval:1127.98,avg:707.46,cur:754.37},{w:51,eval:1035.14,avg:707.59,cur:689.81},{w:52,eval:1092.93,avg:707.59,cur:728.32}
    ]
  },
  {
    name: "QQQ", ticker: "QQQ", color: "#FF6B35", startWeek: 2, firstPrice: 624.13,
    data: [
      {w:2,eval:9.83,avg:623.56,cur:613.57},{w:3,eval:30.01,avg:616.17,cur:616.37},{w:4,eval:50.42,avg:618.00,cur:623.19},
      {w:5,eval:69.33,avg:618.25,cur:612.50},{w:6,eval:91.00,avg:619.14,cur:626.02},{w:7,eval:110.17,avg:619.65,cur:620.61},
      {w:8,eval:130.79,avg:618.26,cur:622.06},{w:9,eval:150.32,avg:619.92,cur:621.25},{w:10,eval:167.08,avg:619.62,cur:609.05},
      {w:11,eval:184.58,avg:618.72,cur:601.24},{w:12,eval:206.93,avg:617.22,cur:608.81},{w:13,eval:226.33,avg:616.50,cur:607.29},
      {w:14,eval:243.36,avg:615.47,cur:599.75},{w:15,eval:260.63,avg:614.41,cur:593.72},{w:16,eval:273.28,avg:613.53,cur:578.75},
      {w:17,eval:284.67,avg:611.99,cur:562.58},{w:18,eval:316.41,avg:609.47,cur:584.98},
      {w:19,eval:350.95,avg:608.77,cur:611.07},{w:20,eval:393.61,avg:609.29,cur:648.85},{w:21,eval:423.19,avg:611.17,cur:663.88},{w:22,eval:450.14,avg:613.39,cur:674.15},{w:23,eval:495.73,avg:616.29,cur:711.23},{w:24,eval:514.10,avg:619.89,cur:708.93},{w:25,eval:540.63,avg:623.14,cur:717.54},{w:26,eval:576.52,avg:626.86,cur:738.31},{w:27,eval:569.59,avg:630.64,cur:705.06},{w:28,eval:604.01,avg:633.49,cur:721.34},{w:29,eval:634.22,avg:635.77,cur:740.62},{w:30,eval:632.18,avg:639.71,cur:706.52},{w:31,eval:651.43,avg:641.44,cur:712.60},{w:32,eval:691.45,avg:644.62,cur:725.51},{w:33,eval:683.26,avg:646.55,cur:695.33},{w:34,eval:692.92,avg:648.08,cur:684.23},{w:35,eval:708.84,avg:648.64,cur:687.99},{w:36,eval:757.11,avg:649.67,cur:723.03},{w:37,eval:777.58,avg:650.87,cur:731.07},{w:38,eval:770.71,avg:651.93,cur:713.44},{w:39,eval:785.99,avg:652.87,cur:716.43},{w:40,eval:800.83,avg:653.79,cur:718.96},{w:41,eval:808.23,avg:654.73,cur:714.88},{w:42,eval:832.65,avg:655.05,cur:721.45},{w:43,eval:867.19,avg:656.73,cur:744.50},{w:44,eval:884.54,avg:657.92,cur:749.77},{w:45,eval:898.30,avg:659.17,cur:751.27},{w:46,eval:860.27,avg:660.19,cur:709.80},{w:47,eval:865.54,avg:660.94,cur:704.40},{w:48,eval:860.13,avg:661.59,cur:690.49},{w:49,eval:828.81,avg:661.89,cur:656.10},{w:50,eval:870.83,avg:662.14,cur:679.89},{w:51,eval:782.96,avg:662.18,cur:608.45},{w:52,eval:837.71,avg:662.18,cur:650.99}
    ]
  },
  {
    name: "SOXX", ticker: "SOXX", color: "#00D4AA", startWeek: 2, firstPrice: 103.95,
    data: [
      {w:2,eval:9.57,avg:104.14,cur:99.76},{w:3,eval:29.66,avg:100.98,cur:99.87},{w:4,eval:50.32,avg:101.25,cur:101.90},
      {w:5,eval:72.17,avg:101.32,cur:104.46},{w:6,eval:96.03,avg:102.61,cur:109.48},{w:7,eval:120.85,avg:103.80,cur:114.04},
      {w:8,eval:141.80,avg:105.22,cur:114.78},{w:9,eval:162.05,avg:106.74,cur:115.32},{w:10,eval:183.19,avg:107.70,cur:116.05},
      {w:11,eval:206.35,avg:108.74,cur:118.10},{w:12,eval:229.44,avg:109.55,cur:119.81},{w:13,eval:244.24,avg:110.47,cur:117.43},
      {w:14,eval:243.17,avg:110.75,cur:107.84},{w:15,eval:269.10,avg:110.70,cur:110.44},{w:16,eval:287.32,avg:110.89,cur:110.00},
      {w:17,eval:300.55,avg:111.10,cur:107.83},{w:18,eval:336.22,avg:110.99,cur:113.20},
      {w:19,eval:404.42,avg:111.41,cur:128.87},{w:20,eval:456.07,avg:112.30,cur:138.57},{w:21,eval:528.35,avg:113.46,cur:153.87},{w:22,eval:553.84,avg:114.81,cur:155.25},{w:23,eval:640.48,avg:116.32,cur:173.43},{w:24,eval:645.42,avg:118.06,cur:169.51},{w:25,eval:703.13,avg:119.60,cur:179.11},{w:26,eval:764.86,avg:121.40,cur:189.69},{w:27,eval:743.78,avg:123.24,cur:179.92},{w:28,eval:843.32,avg:125.01,cur:198.75},{w:29,eval:919.03,avg:126.27,cur:213.15},{w:30,eval:874.19,avg:128.76,cur:196.65},{w:31,eval:852.44,avg:129.86,cur:188.77},{w:32,eval:903.00,avg:131.84,cur:193.78},{w:33,eval:830.51,avg:133.06,cur:173.94},{w:34,eval:859.32,avg:134.17,cur:175.67},{w:35,eval:835.37,avg:134.64,cur:168.30},{w:36,eval:911.31,avg:135.18,cur:181.09},{w:37,eval:935.34,avg:135.80,cur:183.47},{w:38,eval:895.42,avg:136.34,cur:173.35},{w:39,eval:887.64,avg:136.81,cur:169.54},{w:40,eval:919.49,avg:137.24,cur:173.29},{w:41,eval:944.22,avg:137.73,cur:175.69},{w:42,eval:972.43,avg:137.90,cur:177.69},{w:43,eval:1052.65,avg:138.72,cur:190.89},{w:44,eval:1099.22,avg:139.31,cur:197.29},{w:45,eval:1050.58,avg:139.89,cur:186.47},{w:46,eval:937.86,avg:140.32,cur:164.46},{w:47,eval:920.54,avg:140.63,cur:159.40},{w:48,eval:919.14,avg:140.92,cur:157.17},{w:49,eval:809.40,avg:141.03,cur:136.53},{w:50,eval:897.19,avg:141.13,cur:149.30},{w:51,eval:745.03,avg:141.13,cur:123.40},{w:52,eval:809.45,avg:141.13,cur:134.07}
    ]
  },
  {
    name: "DRAM", ticker: "DRAM", color: "#A78BFA", startWeek: 28, firstPrice: 59.73,
    data: [
      {w:28,eval:22.02,avg:61.92,cur:65.01},{w:29,eval:41.32,avg:64.91,cur:76.71},{w:30,eval:65.14,avg:69.44,cur:71.88},{w:31,eval:67.51,avg:69.08,cur:60.63},{w:32,eval:97.94,avg:67.51,cur:63.04},{w:33,eval:101.57,avg:65.33,cur:52.72},{w:34,eval:122.70,avg:63.67,cur:53.20},{w:35,eval:128.28,avg:62.37,cur:50.37},{w:36,eval:140.79,avg:61.39,cur:50.60},{w:37,eval:172.11,avg:60.88,cur:57.32},{w:38,eval:185.16,avg:60.68,cur:57.68},{w:39,eval:191.32,avg:60.34,cur:55.83},{w:40,eval:217.15,avg:60.13,cur:59.69},{w:41,eval:226.65,avg:60.17,cur:59.10},{w:42,eval:245.47,avg:60.16,cur:59.61},{w:43,eval:262.85,avg:60.06,cur:61.91},{w:44,eval:273.27,avg:60.08,cur:61.56},{w:45,eval:265.46,avg:60.04,cur:57.19},{w:46,eval:226.50,avg:59.61,cur:46.45},{w:47,eval:241.20,avg:59.05,cur:47.06},{w:48,eval:257.64,avg:58.63,cur:48.01},{w:49,eval:210.84,avg:58.63,cur:39.29},{w:50,eval:227.54,avg:58.63,cur:42.40},{w:51,eval:179.03,avg:58.63,cur:33.36},{w:52,eval:201.61,avg:58.63,cur:37.57}
    ]
  },
  {
    name: "마이크론", ticker: "MU", color: "#06B6D4", startWeek: 29, firstPrice: 1074.00,
    data: [
      {w:29,eval:15.13,avg:1047.97,cur:1133.99},{w:30,eval:42.64,avg:1114.19,cur:1132.33},{w:31,eval:49.55,avg:1101.47,cur:975.56},{w:32,eval:77.58,avg:1059.26,cur:979.30},{w:33,eval:86.82,avg:1025.69,cur:848.95},{w:34,eval:115.01,avg:1007.85,cur:920.95},{w:35,eval:114.40,avg:991.75,cur:823.03},{w:36,eval:134.35,avg:978.74,cur:877.57},{w:37,eval:161.29,avg:974.89,cur:971.66},{w:38,eval:172.41,avg:974.64,cur:966.78},{w:39,eval:178.42,avg:971.46,cur:932.86},{w:40,eval:207.15,avg:970.65,cur:1016.59},{w:41,eval:210.32,avg:972.71,cur:975.26},{w:42,eval:236.21,avg:973.44,cur:1015.80},{w:43,eval:259.52,avg:975.77,cur:1082.28},{w:44,eval:270.07,avg:980.10,cur:1077.19},{w:45,eval:269.78,avg:982.99,cur:1029.00},{w:46,eval:241.62,avg:980.98,cur:878.84},{w:47,eval:252.94,avg:977.28,cur:877.55},{w:48,eval:266.56,avg:974.75,cur:884.74},{w:49,eval:207.89,avg:974.75,cur:690.00},{w:50,eval:234.49,avg:974.75,cur:778.31},{w:51,eval:179.12,avg:974.75,cur:594.51},{w:52,eval:194.92,avg:974.75,cur:646.95}
    ]
  },
  {
    name: "JEPQ", ticker: "JEPQ", color: "#E879F9", startWeek: 49, firstPrice: 56.54,
    data: [
      {w:49,eval:11.52,avg:56.54,cur:54.34},{w:50,eval:23.91,avg:56.33,cur:56.19},{w:51,eval:32.84,avg:55.67,cur:50.84},{w:52,eval:51.14,avg:54.79,cur:53.95}
    ]
  },
  {
    name: "QQQI", ticker: "QQQI", color: "#BEF264", startWeek: 49, firstPrice: 51.28,
    data: [
      {w:49,eval:11.56,avg:51.28,cur:49.48},{w:50,eval:23.96,avg:51.15,cur:51.13},{w:51,eval:32.51,avg:50.41,cur:45.58},{w:52,eval:51.00,avg:49.49,cur:48.59}
    ]
  },
  {
    name: "KRX금현물", ticker: "KRX금", color: "#FFE066", startWeek: 1, isKR: true, firstPrice: 25385,
    data: [
      {w:1,eval:365943,avg:27112,cur:28149},{w:2,eval:427643,avg:27242,cur:28510},{w:3,eval:492909,avg:27431,cur:28995},
      {w:4,eval:570742,avg:27677,cur:30039},{w:5,eval:615072,avg:27821,cur:29289},{w:6,eval:676757,avg:27977,cur:29424},
      {w:7,eval:767357,avg:28178,cur:30694},{w:8,eval:887607,avg:28434,cur:32874},{w:9,eval:1027742,avg:28832,cur:35439},
      {w:10,eval:1008412,avg:29159,cur:32529},{w:11,eval:1069842,avg:29417,cur:32419},{w:12,eval:1150257,avg:29589,cur:32865},
      {w:13,eval:1240592,avg:29802,cur:33530},{w:14,eval:1319352,avg:30049,cur:33830},{w:15,eval:1391932,avg:30235,cur:33950},
      {w:16,eval:1298152,avg:30376,cur:30185},{w:17,eval:1364607,avg:30369,cur:30325},{w:18,eval:1490587,avg:30401,cur:31715},
      {w:19,eval:1553527,avg:30454,cur:31705},{w:20,eval:1624332,avg:30501,cur:31850},{w:21,eval:1646692,avg:30539,cur:31070},{w:22,eval:1668682,avg:30539,cur:30340},{w:23,eval:1775532,avg:30527,cur:31150},{w:24,eval:1799187,avg:30543,cur:30495},{w:25,eval:1849807,avg:30526,cur:30325},{w:26,eval:1890297,avg:30513,cur:30005},{w:27,eval:1960707,avg:30495,cur:30165},{w:28,eval:1861842,avg:30480,cur:28210},{w:29,eval:1883352,avg:30455,cur:28110},{w:30,eval:1844142,avg:30423,cur:27120},{w:31,eval:1961703,avg:30380,cur:28435},{w:32,eval:1938342,avg:30355,cur:27695},{w:33,eval:1877651,avg:30313,cur:26450},{w:34,eval:1895098,avg:30259,cur:26325},{w:35,eval:1903537,avg:30212,cur:26080},{w:36,eval:2022099,avg:30153,cur:27330},{w:37,eval:2071547,avg:30118,cur:27625},{w:38,eval:2161858,avg:30092,cur:28450},{w:39,eval:2185685,avg:30076,cur:28390},{w:40,eval:2127503,avg:30045,cur:27280},{w:41,eval:2092379,avg:30004,cur:26490},{w:42,eval:2184059,avg:29970,cur:27305},{w:43,eval:2150550,avg:29924,cur:26550},{w:44,eval:2091899,avg:29875,cur:25515},{w:45,eval:2055584,avg:29818,cur:24770},{w:46,eval:2099667,avg:29764,cur:25000},{w:47,eval:2023529,avg:29707,cur:23810},{w:48,eval:2049915,avg:29636,cur:23840},{w:49,eval:2144646,avg:29565,cur:24655},{w:50,eval:2063273,avg:29513,cur:23450},{w:51,eval:1890949,avg:29443,cur:21250},{w:52,eval:1971137,avg:29355,cur:21905}
    ]
  }
];

const VERSION = "v52.1";
const MAX_WEEK = 52;
const WEEKS = Array.from({length: MAX_WEEK}, (_, i) => i + 1);

const WEEK_FX = {
  1:1400, 2:1400, 3:1400, 4:1400, 5:1400, 6:1400, 7:1400, 8:1400, 9:1400,
  10:1400, 11:1400, 12:1400, 13:1400, 14:1400, 15:1400, 16:1400, 17:1400, 18:1400,
  19:1450, 20:1476, 21:1484, 22:1479, 23:1467, 24:1501, 25:1520, 26:1510, 27:1560, 28:1521, 29:1530, 30:1539, 31:1532, 32:1505, 33:1493, 34:1466, 35:1448, 36:1413, 37:1421, 38:1390, 39:1383, 40:1351, 41:1346, 42:1391, 43:1359, 44:1350, 45:1346, 46:1341, 47:1329, 48:1336, 49:1364, 50:1340, 51:1346, 52:1338
};

// 코스피/코스닥 지수 데이터
const INDEX_DATA = {
  KOSPI: [{w:27,cur:8160.59},{w:28,cur:8123.62},{w:29,cur:9052.42},{w:30,cur:8411.21},{w:31,cur:8088.34},{w:32,cur:7475.94},{w:33,cur:6820.60},{w:34,cur:6690.62},{w:35,cur:6595.45},{w:36,cur:6258.77},{w:37,cur:6977.94},{w:38,cur:6912.95},{w:39,cur:6788.88},{w:40,cur:6687.21},{w:41,cur:6909.91},{w:42,cur:6801.45},{w:43,cur:7080.92},{w:44,cur:7003.74},{w:45,cur:6625.93},{w:46,cur:5668.05},{w:47,cur:5550.30},{w:48,cur:5730.74},{w:49,cur:5059.69},{w:50,cur:5290.53},{w:51,cur:4869.96},{w:52,cur:4915.68}],
  KOSDAQ: [{w:27,cur:1002.44},{w:28,cur:1029.05},{w:29,cur:966.59},{w:30,cur:851.37},{w:31,cur:868.41},{w:32,cur:837.43},{w:33,cur:791.84},{w:34,cur:748.22},{w:35,cur:719.76},{w:36,cur:798.81},{w:37,cur:864.65},{w:38,cur:801.94},{w:39,cur:838.41},{w:40,cur:813.50},{w:41,cur:820.64},{w:42,cur:826.17},{w:43,cur:844.48},{w:44,cur:893.29},{w:45,cur:892.27},{w:46,cur:794.78},{w:47,cur:751.69},{w:48,cur:724.38},{w:49,cur:644.27},{w:50,cur:699.66},{w:51,cur:645.68},{w:52,cur:708.99}],
};

const WEEK_DATES = {
  1:"12/06", 2:"12/14", 3:"12/20", 4:"12/28",
  5:"1/04",  6:"1/11",  7:"1/17",  8:"1/25",
  9:"2/01",  10:"2/08", 11:"2/15", 12:"2/21",
  13:"3/01", 14:"3/08", 15:"3/16", 16:"3/22",
  17:"3/29", 18:"4/05", 19:"4/11", 20:"4/18", 21:"4/26", 22:"5/03", 23:"5/09", 24:"5/16", 25:"5/23", 26:"5/30", 27:"6/06", 28:"6/13", 29:"6/20", 30:"6/27", 31:"7/04", 32:"7/11", 33:"7/18", 34:"7/25", 35:"8/01", 36:"8/09", 37:"8/15", 38:"8/22", 39:"8/29", 40:"9/05", 41:"9/13", 42:"9/20", 43:"9/27", 44:"10/04", 45:"10/11", 46:"10/18", 47:"10/25", 48:"11/01", 49:"11/08", 50:"11/15", 51:"11/22", 52:"11/29"
};


// 주차별 포트폴리오 총 평가금액 (원화)
const PORTFOLIO_KRW = [
  0, 994249, 1177637, 1422551, 1693990, 1911206,
  2145004, 2485734, 2921820, 3249563, 3313617,
  3523785, 3835877, 4060950, 4266144, 4556522,
  4581646, 4743190, 5235202, 5967135, 6694364, 7308111, 7630152, 8499491, 8774317, 9223807, 9634053, 9487725, 9763976, 10278343, 10136012, 10421745, 10942817, 10485387, 10639754, 10486357, 10930592, 11325435, 11181529, 11165545, 11009567, 11112438, 11893728, 12190329, 12161022, 11988485, 11282956, 11064703, 10998670, 10656715, 11011646, 9501556, 10085973
];

// 주차별 투입 원가 누적 (평단가 × 보유수량, 원화 환산)
const SAVINGS_KRW = [
  0, 987103, 1185693, 1410162, 1631862, 1862824,
  2099917, 2365269, 2703895, 2968464, 3233415,
  3486460, 3747318, 4010296, 4275509, 4539248,
  4801787, 5058240, 5371197, 5718468, 6062436, 6357127, 6609537, 6836000, 7224341, 7564621, 7799124, 8176899, 8277138, 8514310, 8922857, 9091574, 9335510, 9554725, 9695212, 9764587, 9745940, 9949753, 9943371, 9969877, 9731529, 9861890, 10206993, 10154196, 10098541, 10230214, 10355382, 10437616, 10631101, 10954880, 10960988, 11086335, 11100357
];

const MODE_INFO = {
  cumReturn:    { label: "누적 등락률", short: "누적",   desc: "첫 매수가 기준 종목 자체 등락률 (%) — 코스피/코스닥 지수 포함" },
  evalUSD:      { label: "평가금액 ($)",  short: "평가액",  desc: "보유 평가금액 (국내주식 주차별 환율 환산)" },
  gapRate:      { label: "괴리율",        short: "괴리율",  desc: "현재가 vs 평단가 차이 (%) — 마이너스 구간이 추매 기회였던 시점" },
  weeklyReturn: { label: "주간 등락률",   short: "주간",    desc: "매주 각 종목의 주간 등락률 (%) — 어떤 주에 어떤 종목이 크게 움직였는지" },
  savings:      { label: "원가 비교",     short: "원가",    desc: "전체 포트폴리오 평가금액 vs 투입 원가 (평단가 × 보유수량) 비교 (원화)" },
  donut:        { label: "포트 비중",     short: "비중",    desc: "현재 보유 평가금액 기준 종목별 비중 (도넛 차트)" },
};

export default function StockChart() {
  const [mode, setMode] = useState("cumReturn");
  const [enabled, setEnabled] = useState(Object.fromEntries(STOCKS.map(s => [s.ticker, true])));
  const toggle = t => setEnabled(p => ({...p, [t]: !p[t]}));
  const [savingsHover, setSavingsHover] = useState(null); // { week, x, portVal, saveVal, pct }
  const [isMobile, setIsMobile] = useState(false);
  const [donutWeek, setDonutWeek] = useState(MAX_WEEK);
  const chartW = isMobile ? Math.min(480, typeof window !== "undefined" ? window.innerWidth - 24 : 480) : 960;

  const chartData = useMemo(() => {
    if (mode === "savings" || mode === "donut") return [];
    return STOCKS.filter(s => enabled[s.ticker]).map(stock => {
      const firstAvg = stock.data[0].avg;
      const points = stock.data.map(d => {
        let val;
        if (mode === "evalUSD")       val = stock.isKR ? d.eval / (WEEK_FX[d.w] || 1400) : d.eval;
        else if (mode === "cumReturn") val = ((d.cur - stock.firstPrice) / stock.firstPrice) * 100;
        else if (mode === "gapRate")     val = ((d.cur - d.avg) / d.avg) * 100;
        else if (mode === "weeklyReturn") {
          const idx = stock.data.findIndex(x => x.w === d.w);
          const prev = idx > 0 ? stock.data[idx - 1] : null;
          val = prev ? ((d.cur - prev.cur) / prev.cur) * 100 : null;
        }
        return { week: d.w, value: val };
      });
      return { ...stock, points: points.filter(p => p.value !== null) };
    });
  }, [mode, enabled]);

  // 코스피/코스닥 지수 차트 데이터 (누적등락률 모드에서만 표시)
  const indexChartData = useMemo(() => {
    if (mode !== "cumReturn") return [];
    return [
      {
        name: "코스피", ticker: "KOSPI", color: "#60A5FA",
        points: INDEX_DATA.KOSPI.map(d => ({
          week: d.w,
          value: ((d.cur - INDEX_DATA.KOSPI[0].cur) / INDEX_DATA.KOSPI[0].cur) * 100
        }))
      },
      {
        name: "코스닥", ticker: "KOSDAQ", color: "#F472B6",
        points: INDEX_DATA.KOSDAQ.map(d => ({
          week: d.w,
          value: ((d.cur - INDEX_DATA.KOSDAQ[0].cur) / INDEX_DATA.KOSDAQ[0].cur) * 100
        }))
      }
    ];
  // eslint-disable-next-line
  }, [mode]);

  const allChartData = [...chartData, ...indexChartData];

  const allV = allChartData.flatMap(s => s.points.map(p => p.value));
  const rawMin = allV.length ? Math.min(...allV) : -10;
  const rawMax = allV.length ? Math.max(...allV) : 10;
  const pad = (rawMax - rawMin) * 0.08 || 5;
  const yMin = rawMin - pad, yMax = rawMax + pad;

  const cW = chartW, cH = isMobile ? 300 : 480;
  const pL = isMobile ? 48 : 72, pR = isMobile ? 90 : 165, pT = 20, pB = isMobile ? 36 : 44;
  const plotW = cW - pL - pR, plotH = cH - pT - pB;
  const xS = w => pL + ((w - 1) / (MAX_WEEK - 1)) * plotW;
  const yS = v => pT + plotH - ((v - yMin) / (yMax - yMin)) * plotH;

  const gridLines = useMemo(() => {
    if (mode === "savings" || mode === "donut") return [];
    const range = yMax - yMin;
    let step;
    if (mode === "cumReturn" || mode === "gapRate" || mode === "weeklyReturn") {
      if (isMobile) step = range > 80 ? 20 : range > 40 ? 10 : 5;
      else step = range > 80 ? 10 : range > 40 ? 5 : 2;
    } else {
      if (isMobile) step = range > 500 ? 200 : range > 200 ? 100 : 50;
      else step = range > 500 ? 100 : range > 200 ? 50 : 25;
    }
    const lines = [];
    for (let v = Math.ceil(yMin / step) * step; v <= yMax; v += step) lines.push(+(v.toFixed(4)));
    return lines;
  }, [yMin, yMax, mode, isMobile]);

  const fmtVal = v => {
    if (mode === "evalUSD") return `$${v.toFixed(0)}`;
    return `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`;
  };
  const fmtGrid = v => {
    if (mode === "evalUSD") return `$${v.toFixed(0)}`;
    return `${v >= 0 ? '+' : ''}${v.toFixed(0)}%`;
  };

  const showZeroLine = mode === "cumReturn" || mode === "gapRate" || mode === "weeklyReturn";

  const endLabels = useMemo(() => {
    if (mode === "savings" || mode === "donut") return [];
    const labels = allChartData
      .filter(s => s.points.length > 0)
      .map(s => {
        const last = s.points[s.points.length - 1];
        return { ticker: s.ticker, name: s.name, color: s.color,
          x: xS(last.week), rawY: yS(last.value), y: yS(last.value), value: last.value };
      }).sort((a, b) => a.rawY - b.rawY);
    for (let i = 1; i < labels.length; i++) {
      if (labels[i].y - labels[i - 1].y < 16) labels[i].y = labels[i - 1].y + 16;
    }
    return labels;
  }, [chartData, mode]);

  // 적립 비교 차트 계산
  const savingsChart = useMemo(() => {
    if (mode !== "savings") return null;
    const weeks = WEEKS.filter(w => PORTFOLIO_KRW[w] > 0);
    const portPoints = weeks.map(w => ({ week: w, value: PORTFOLIO_KRW[w] / 10000 }));
    const savePoints = weeks.map(w => ({ week: w, value: SAVINGS_KRW[w] / 10000 }));
    const allVals = [...portPoints, ...savePoints].map(p => p.value);
    const mn = Math.min(...allVals), mx = Math.max(...allVals);
    const pd2 = (mx - mn) * 0.1;
    const yMn = mn - pd2, yMx = mx + pd2;
    const _cH = isMobile ? 300 : 480;
    const _pT = 20, _pB = isMobile ? 36 : 44;
    const _plotH = _cH - _pT - _pB;
    const yS2 = v => _pT + _plotH - ((v - yMn) / (yMx - yMn)) * _plotH;
    const range = yMx - yMn;
    const step = isMobile
      ? (range > 500 ? 200 : range > 200 ? 100 : 50)
      : (range > 500 ? 100 : range > 200 ? 50 : 25);
    const grids = [];
    for (let v = Math.ceil(yMn / step) * step; v <= yMx; v += step) grids.push(v);
    const portLast = portPoints[portPoints.length - 1];
    const saveLast = savePoints[savePoints.length - 1];
    const diff = portLast.value - saveLast.value;
    const diffPct = (diff / saveLast.value * 100);
    return { portPoints, savePoints, yS2, grids, diff, diffPct };
  }, [mode, isMobile]);

  const fmtKRW = v => {
    if (v >= 10000) return `${(v / 10000).toFixed(2)}억원`;
    return `${Math.round(v).toLocaleString()}만원`;
  };

  return (
    <div style={{ background: "#0a0a14", color: "#e0e0e0", minHeight: "100vh",
      fontFamily: "'Pretendard','Noto Sans KR',sans-serif", padding: "20px 16px" }}>
      <link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css" rel="stylesheet"/>

      {/* PC/모바일 전환 버튼 */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "8px" }}>
        <button onClick={() => setIsMobile(v => !v)} style={{
          padding: "5px 14px", borderRadius: "16px", border: "1px solid #2a2a4a",
          background: "#16162a", color: "#9aaabb", cursor: "pointer",
          fontSize: "12px", fontWeight: 700, display: "flex", alignItems: "center", gap: "6px"
        }}>
          {isMobile ? "🖥 PC 보기" : "📱 모바일 보기"}
        </button>
      </div>

      <h1 style={{ fontSize: isMobile ? "20px" : "26px", fontWeight: 800, textAlign: "center",
        background: "linear-gradient(135deg,#3B82F6,#00D4AA)",
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        marginBottom: "4px", letterSpacing: "-0.5px" }}>{isMobile ? "주식 모으기" : "주식 모으기 추적 차트"}</h1>
      <p style={{ textAlign: "center", color: "#c0c8d8", fontSize: "13px", marginBottom: "16px" }}>
        1주차 ~ {MAX_WEEK}주차 · 국내주식 주차별 환율 적용 · {VERSION}
      </p>

      {/* 모드 버튼 */}
      <div style={{ display: "flex", justifyContent: "center", gap: "6px", marginBottom: "8px", flexWrap: "wrap" }}>
        {Object.entries(MODE_INFO).map(([m, info]) => (
          <button key={m} onClick={() => setMode(m)} style={{
            padding: isMobile ? "5px 10px" : "7px 16px", borderRadius: "20px", border: "none", cursor: "pointer",
            fontSize: isMobile ? "11px" : "13px", fontWeight: 700, transition: "all 0.2s",
            background: mode === m ? (m === "savings" || m === "donut" ? "#10B981" : "#3B82F6") : "#16162a",
            color: mode === m ? "#fff" : "#6b7280",
            boxShadow: mode === m ? `0 0 16px ${m === "savings" || m === "donut" ? "rgba(16,185,129,0.3)" : "rgba(59,130,246,0.3)"}` : "none"
          }}>{isMobile ? info.short : info.label}</button>
        ))}
      </div>

      {/* 모드 설명 */}
      {!isMobile && (
        <p style={{ textAlign: "center", color: "#b0bccf", fontSize: "12px", marginBottom: "14px", minHeight: "16px" }}>
          {MODE_INFO[mode].desc}
        </p>
      )}

      {/* 종목 토글 (savings 모드 제외) */}
      {mode !== "savings" && mode !== "donut" && (
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "5px", marginBottom: "18px" }}>
          {STOCKS.map(s => (
            <button key={s.ticker} onClick={() => toggle(s.ticker)} style={{
              padding: isMobile ? "3px 8px" : "4px 12px", borderRadius: "14px",
              border: `1.5px solid ${enabled[s.ticker] ? s.color : '#333'}`,
              cursor: "pointer", fontSize: isMobile ? "10px" : "12px", fontWeight: 700, transition: "all 0.15s",
              background: enabled[s.ticker] ? s.color + "18" : "transparent",
              color: enabled[s.ticker] ? s.color : "#444"
            }}>{isMobile ? s.ticker : s.name}</button>
          ))}
        </div>
      )}

      {/* 포트 비중 차트 */}
      {mode === "donut" && (() => {
        // 선택 가능한 주차: DRAM 편입(28주차)부터
        const donutWeeks = WEEKS.filter(w => w >= 28 && PORTFOLIO_KRW[w] > 0);

        // 선택 주차 데이터 계산
        const fx = WEEK_FX[donutWeek] || 1400;
        const weekData = STOCKS.map(stock => {
          const d = stock.data.find(x => x.w === donutWeek);
          if (!d) return null;
          const evalKRW = stock.isKR ? d.eval : d.eval * fx;
          return { name: stock.name, ticker: stock.ticker, color: stock.color, evalKRW, eval: d.eval, isKR: stock.isKR };
        }).filter(Boolean);

        const total = weekData.reduce((s, d) => s + d.evalKRW, 0);
        const items = weekData.map(d => ({ ...d, pct: d.evalKRW / total * 100 }))
          .sort((a, b) => b.pct - a.pct);

        // SVG 도넛
        const cx = isMobile ? 150 : 200, cy = isMobile ? 150 : 200, R = isMobile ? 120 : 160, r = isMobile ? 68 : 90;
        let angle = -Math.PI / 2;
        const slices = items.map(item => {
          const sweep = (item.pct / 100) * 2 * Math.PI;
          const x1 = cx + R * Math.cos(angle), y1 = cy + R * Math.sin(angle);
          const x2 = cx + R * Math.cos(angle + sweep), y2 = cy + R * Math.sin(angle + sweep);
          const ix1 = cx + r * Math.cos(angle), iy1 = cy + r * Math.sin(angle);
          const ix2 = cx + r * Math.cos(angle + sweep), iy2 = cy + r * Math.sin(angle + sweep);
          const large = sweep > Math.PI ? 1 : 0;
          const path = `M ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2} L ${ix2} ${iy2} A ${r} ${r} 0 ${large} 0 ${ix1} ${iy1} Z`;
          angle += sweep;
          return { ...item, path };
        });

        const fmtM = v => v >= 10000 ? `${(v/10000).toFixed(1)}억` : `${Math.round(v)}만`;
        const totalDisp = fmtM(total / 10000);

        return (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {/* 주차 선택 슬라이더 */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ color: "#9aaabb", fontSize: "13px" }}>
                <span style={{ color: "#3B82F6", fontWeight: 800 }}>{donutWeek}주차</span>
                {"  "}·{"  "}{WEEK_DATES[donutWeek]}{"  "}기준
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", maxWidth: "500px" }}>
                <span style={{ color: "#6b7585", fontSize: "11px" }}>28주</span>
                <input type="range" min={28} max={MAX_WEEK} value={donutWeek}
                  onChange={e => setDonutWeek(Number(e.target.value))}
                  style={{ flex: 1, accentColor: "#3B82F6", cursor: "pointer" }}
                />
                <span style={{ color: "#6b7585", fontSize: "11px" }}>{MAX_WEEK}주</span>
              </div>
              {/* 주차 빠른 선택 버튼 */}
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", justifyContent: "center" }}>
                {donutWeeks.filter((w, i) => i % 4 === 0 || w === MAX_WEEK).map(w => (
                  <button key={w} onClick={() => setDonutWeek(w)} style={{
                    padding: "3px 10px", borderRadius: "12px", border: "none", cursor: "pointer",
                    fontSize: "11px", fontWeight: 700,
                    background: donutWeek === w ? "#3B82F6" : "#16162a",
                    color: donutWeek === w ? "#fff" : "#6b7280"
                  }}>{w}주</button>
                ))}
              </div>
            </div>

            {/* 도넛 + 리스트 */}
            <div style={{ display: "flex", gap: "24px", alignItems: "flex-start", flexWrap: "wrap", flexDirection: isMobile ? "column" : "row" }}>
              <div style={{ position: "relative" }}>
                <svg width={isMobile ? 300 : 400} height={isMobile ? 300 : 400} style={{ background: "#0e0e1c", borderRadius: "12px" }}>
                  {slices.map((s, i) => (
                    <path key={i} d={s.path} fill={s.color} stroke="#0e0e1c" strokeWidth="2" opacity="0.92"/>
                  ))}
                  <text x={cx} y={cy - 10} textAnchor="middle" fill="#e8eaf6" fontSize="13" fontFamily="'Pretendard',sans-serif" fontWeight="700">포트폴리오 총액</text>
                  <text x={cx} y={cy + 14} textAnchor="middle" fill="#e8eaf6" fontSize="17" fontFamily="monospace" fontWeight="800">{totalDisp}</text>
                  <text x={cx} y={cy + 36} textAnchor="middle" fill="#6b7585" fontSize="11" fontFamily="monospace">{donutWeek}주차 · {WEEK_DATES[donutWeek]}</text>
                </svg>
              </div>
              <div style={{ flex: 1, minWidth: "280px" }}>
                <div style={{ fontSize: "13px", color: "#9aaabb", marginBottom: "12px", fontWeight: 700 }}>종목별 비중 (평가금액 기준)</div>
                {items.map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                    <div style={{ width: "12px", height: "12px", borderRadius: "3px", background: item.color, flexShrink: 0 }}/>
                    <div style={{ flex: 1, fontSize: "13px", color: "#c8d0e0", fontFamily: "'Pretendard',sans-serif" }}>{item.name}</div>
                    <div style={{ fontSize: "13px", color: "#9aaabb", fontFamily: "monospace", width: "48px", textAlign: "right" }}>{item.pct.toFixed(1)}%</div>
                    <div style={{ width: "140px", height: "6px", background: "#1a1a30", borderRadius: "3px" }}>
                      <div style={{ width: `${item.pct}%`, height: "100%", background: item.color, borderRadius: "3px", opacity: 0.85 }}/>
                    </div>
                    <div style={{ fontSize: "12px", color: "#6b7585", fontFamily: "monospace", width: "80px", textAlign: "right" }}>
                      {item.isKR ? `${(item.eval/10000).toFixed(0)}만원` : `$${item.eval.toFixed(0)}`}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })()}

      {/* 메인 라인 차트 */}
      {mode !== "savings" && mode !== "donut" && (
        <div style={{ display: "flex", justifyContent: "center", overflowX: "auto" }}>
          <svg width={cW} height={cH} style={{ background: "#0e0e1c", borderRadius: "10px", border: "1px solid #1a1a2e" }}>
            {gridLines.map(v => (
              <g key={v}>
                <line x1={pL} y1={yS(v)} x2={cW - pR} y2={yS(v)}
                  stroke={showZeroLine && v === 0 ? "#3a3a5a" : "#151525"}
                  strokeWidth={showZeroLine && v === 0 ? 1.5 : 0.5}/>
                <text x={pL - 8} y={yS(v) + 4} textAnchor="end" fill="#9aaabb" fontSize={isMobile ? "8" : "10"} fontFamily="monospace">
                  {fmtGrid(v)}
                </text>
              </g>
            ))}
            {mode === "gapRate" && yMin < 0 && yMax > 0 && (
              <rect x={pL} y={yS(0)} width={plotW} height={yS(yMin) - yS(0)} fill="#1a0a0a" opacity="0.4"/>
            )}
            {WEEKS.filter(w => w === 1 || w % (isMobile ? 5 : 4) === 0 || (w === MAX_WEEK && MAX_WEEK % (isMobile ? 5 : 4) >= 2)).map(w => (
              <text key={w} x={xS(w)} y={cH - 12} textAnchor="middle" fill="#9aaabb" fontSize={isMobile ? "8" : "9"} fontFamily="monospace">
                {WEEK_DATES[w]}
              </text>
            ))}
            {allChartData.map(stock => {
              const pts = stock.points;
              if (pts.length < 2) return null;
              const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xS(p.week)} ${yS(p.value)}`).join(' ');
              return <path key={stock.ticker} d={d} fill="none" stroke={stock.color}
                strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" opacity="0.9"/>;
            })}
            {!isMobile && endLabels.map(l => (
              <g key={l.ticker}>
                {Math.abs(l.y - l.rawY) > 4 && (
                  <line x1={l.x + 2} y1={l.rawY} x2={l.x + 10} y2={l.y} stroke={l.color} strokeWidth="0.5" opacity="0.5"/>
                )}
                <text x={l.x + 12} y={l.y + 4} fill={l.color} fontSize="11" fontWeight="700"
                  fontFamily="'Pretendard',sans-serif">{l.name} {fmtVal(l.value)}</text>
              </g>
            ))}
          </svg>
        </div>
      )}

      {mode === "savings" && savingsChart && (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
          {/* 요약 카드 */}
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center", marginBottom: "4px" }}>
            <div style={{ background: "#0e0e1c", border: "1px solid #1a1a2e", borderRadius: "10px", padding: "12px 24px", textAlign: "center" }}>
              <div style={{ color: "#9aaabb", fontSize: "12px", marginBottom: "4px" }}>포트폴리오 평가금액</div>
              <div style={{ color: "#3B82F6", fontSize: "20px", fontWeight: 800 }}>
                {fmtKRW(savingsChart.portPoints[savingsChart.portPoints.length - 1].value)}
              </div>
            </div>
            <div style={{ background: "#0e0e1c", border: "1px solid #1a1a2e", borderRadius: "10px", padding: "12px 24px", textAlign: "center" }}>
              <div style={{ color: "#9aaabb", fontSize: "12px", marginBottom: "4px" }}>투입 원가</div>
              <div style={{ color: "#9CA3AF", fontSize: "20px", fontWeight: 800 }}>
                {fmtKRW(savingsChart.savePoints[savingsChart.savePoints.length - 1].value)}
              </div>
            </div>
            <div style={{ background: "#0e0e1c", border: "1px solid #1a1a2e", borderRadius: "10px", padding: "12px 24px", textAlign: "center" }}>
              <div style={{ color: "#9aaabb", fontSize: "12px", marginBottom: "4px" }}>원가 대비 손익</div>
              <div style={{ color: savingsChart.diff >= 0 ? "#48C882" : "#DC5050", fontSize: "20px", fontWeight: 800 }}>
                {savingsChart.diff >= 0 ? "+" : ""}{fmtKRW(savingsChart.diff)} ({savingsChart.diff >= 0 ? "+" : ""}{savingsChart.diffPct.toFixed(1)}%)
              </div>
            </div>
          </div>

          <div style={{ overflowX: "auto", position: "relative" }}>
            <svg width={cW} height={cH} style={{ background: "#0e0e1c", borderRadius: "10px", border: "1px solid #1a1a2e" }}
              onMouseMove={e => {
                const rect = e.currentTarget.getBoundingClientRect();
                const mx = e.clientX - rect.left;
                const weeks = savingsChart.portPoints.map(p => p.week);
                let closest = weeks[0], minDist = Infinity;
                for (const w of weeks) {
                  const dist = Math.abs(xS(w) - mx);
                  if (dist < minDist) { minDist = dist; closest = w; }
                }
                if (minDist < 30) {
                  const port = savingsChart.portPoints.find(p => p.week === closest);
                  const save = savingsChart.savePoints.find(p => p.week === closest);
                  if (port && save) {
                    const pct = ((port.value - save.value) / save.value) * 100;
                    setSavingsHover({ week: closest, x: xS(closest), portVal: port.value, saveVal: save.value, pct });
                  }
                } else {
                  setSavingsHover(null);
                }
              }}
              onMouseLeave={() => setSavingsHover(null)}
            >
              {/* 그리드 */}
              {savingsChart.grids.map(v => (
                <g key={v}>
                  <line x1={pL} y1={savingsChart.yS2(v)} x2={cW - pR} y2={savingsChart.yS2(v)} stroke="#151525" strokeWidth="0.5"/>
                  <text x={pL - 6} y={savingsChart.yS2(v) + 4} textAnchor="end" fill="#9aaabb" fontSize={isMobile ? "8" : "10"} fontFamily="monospace">
                    {v >= 10000 ? `${(v/10000).toFixed(0)}억` : `${v}만`}
                  </text>
                </g>
              ))}
              {/* x축 날짜 */}
              {WEEKS.filter(w => w === 1 || w % (isMobile ? 5 : 4) === 0 || (w === MAX_WEEK && MAX_WEEK % (isMobile ? 5 : 4) >= 2)).map(w => (
                <text key={w} x={xS(w)} y={cH - 12} textAnchor="middle" fill="#9aaabb" fontSize={isMobile ? "8" : "9"} fontFamily="monospace">
                  {WEEK_DATES[w]}
                </text>
              ))}
              {/* 포트폴리오 라인 */}
              {savingsChart.portPoints.length >= 2 && (
                <path
                  d={savingsChart.portPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xS(p.week)} ${savingsChart.yS2(p.value)}`).join(' ')}
                  fill="none" stroke="#3B82F6" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"
                />
              )}
              {/* 적립 라인 */}
              {savingsChart.savePoints.length >= 2 && (
                <path
                  d={savingsChart.savePoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xS(p.week)} ${savingsChart.yS2(p.value)}`).join(' ')}
                  fill="none" stroke="#6B7280" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="6,3"
                />
              )}
              {/* 끝 라벨 */}
              {(() => {
                const pl = savingsChart.portPoints[savingsChart.portPoints.length - 1];
                const sl = savingsChart.savePoints[savingsChart.savePoints.length - 1];
                return (
                  <>
                    <text x={xS(pl.week) + 12} y={savingsChart.yS2(pl.value) + 4} fill="#3B82F6" fontSize={isMobile ? "10" : "12"} fontWeight="700"
                      fontFamily="'Pretendard',sans-serif">{isMobile ? `포트 ${fmtKRW(pl.value)}` : `포트폴리오 ${fmtKRW(pl.value)}`}</text>
                    <text x={xS(sl.week) + 12} y={savingsChart.yS2(sl.value) + 4} fill="#9CA3AF" fontSize={isMobile ? "10" : "12"} fontWeight="700"
                      fontFamily="'Pretendard',sans-serif">{isMobile ? `원가 ${fmtKRW(sl.value)}` : `투입 원가 ${fmtKRW(sl.value)}`}</text>
                  </>
                );
              })()}
              {/* 호버 수직선 + 점 */}
              {savingsHover && (() => {
                const port = savingsChart.portPoints.find(p => p.week === savingsHover.week);
                const save = savingsChart.savePoints.find(p => p.week === savingsHover.week);
                return (
                  <g>
                    <line x1={savingsHover.x} y1={pT} x2={savingsHover.x} y2={cH - pB}
                      stroke="#ffffff" strokeWidth="1" strokeDasharray="4,3" opacity="0.25"/>
                    {port && <circle cx={savingsHover.x} cy={savingsChart.yS2(port.value)} r="4" fill="#3B82F6" stroke="#0e0e1c" strokeWidth="1.5"/>}
                    {save && <circle cx={savingsHover.x} cy={savingsChart.yS2(save.value)} r="4" fill="#6B7280" stroke="#0e0e1c" strokeWidth="1.5"/>}
                  </g>
                );
              })()}
            </svg>
            {/* 툴팁 */}
            {savingsHover && (() => {
              const isPositive = savingsHover.pct >= 0;
              const clampedLeft = Math.min(savingsHover.x + 14, cW - 190);
              return (
                <div style={{
                  position: "absolute", top: "20px", left: `${clampedLeft}px`,
                  background: "#12122a", border: `1px solid ${isPositive ? "#10B981" : "#DC5050"}`,
                  borderRadius: "8px", padding: "10px 14px", pointerEvents: "none",
                  fontSize: "12px", lineHeight: "1.8", minWidth: "170px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.5)"
                }}>
                  <div style={{ color: "#9aaabb", fontWeight: 700, marginBottom: "4px" }}>
                    {savingsHover.week}주차 · {WEEK_DATES[savingsHover.week]}
                  </div>
                  <div style={{ color: "#3B82F6" }}>포트 {fmtKRW(savingsHover.portVal)}</div>
                  <div style={{ color: "#6B7280" }}>원가 {fmtKRW(savingsHover.saveVal)}</div>
                  <div style={{ color: isPositive ? "#10B981" : "#DC5050", fontWeight: 800, fontSize: "15px", marginTop: "4px" }}>
                    {isPositive ? "+" : ""}{savingsHover.pct.toFixed(2)}%
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      <p style={{ textAlign: "center", color: "#555", fontSize: "11px", marginTop: "14px" }}>
        괴리율 = (현재가 − 평단가) / 평단가 × 100 · 정규화 = 첫 등장 주차 평단가 기준 100 · 적립 비교: 주차별 환율 적용 · 35주차부터 $4/종목
      </p>
    </div>
  );
}
