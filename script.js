// ===============================
// CONFIGURACIÓN: CAMBIA ESTOS DATOS
// ===============================
const WHATSAPP = "573216513686"; // WhatsApp de atención, con código de país
const X_URL = "https://x.com/"; // Enlace genérico hasta configurar tus redes
const BANK_KEY = "301 354 9794";
const BANK_NAME = "Pablo González";
// ===============================

const TOTAL = 10000;

/*
  NÚMEROS MARCADOS COMO VENDIDOS / NO DISPONIBLES
  ----------------------------------------------
  Números indicados como vendidos en la actualización del 22/12/2026.
*/
const RESERVED_NUMBERS = [
  2, 3, 5, 6, 7, 10, 11, 12, 14, 15, 16, 17, 18, 20, 21, 22 ,
  23, 24, 25, 26, 27, 30, 32, 33, 35, 36, 37, 41, 42, 44, 50, 51 ,
  52, 53, 55, 56, 57, 58, 60, 61, 62, 63, 65, 66, 67, 68, 70, 71 ,
  72, 73, 75, 77, 78, 81, 85, 86, 87, 88, 89, 98, 99, 200, 202, 203 ,
  205, 206, 207, 209, 211, 212, 214, 215, 216, 217, 218, 220, 221, 222, 223, 224 ,
  225, 226, 227, 229, 230, 232, 233, 235, 236, 237, 240, 241, 242, 244, 250, 251 ,
  252, 253, 255, 256, 257, 258, 260, 261, 262, 263, 264, 265, 266, 267, 268, 269 ,
  270, 271, 272, 273, 275, 277, 278, 279, 280, 281, 282, 285, 286, 287, 288, 289 ,
  290, 292, 293, 297, 298, 299, 300, 302, 303, 305, 306, 307, 309, 311, 312, 314 ,
  315, 316, 317, 318, 320, 321, 322, 323, 324, 325, 326, 327, 329, 330, 332, 333 ,
  335, 336, 337, 340, 341, 342, 344, 350, 351, 352, 353, 355, 356, 357, 358, 360 ,
  361, 362, 363, 364, 365, 366, 367, 368, 369, 370, 371, 372, 373, 375, 377, 378 ,
  379, 380, 381, 382, 385, 386, 387, 388, 389, 390, 392, 393, 397, 398, 399, 500 ,
  502, 503, 505, 506, 507, 509, 511, 512, 514, 515, 516, 517, 518, 520, 521, 522 ,
  523, 524, 525, 526, 527, 529, 530, 532, 533, 535, 536, 537, 540, 541, 542, 544 ,
  550, 551, 552, 553, 555, 556, 557, 558, 560, 561, 562, 563, 564, 565, 566, 567 ,
  568, 569, 570, 571, 572, 573, 575, 577, 578, 579, 580, 581, 582, 585, 586, 587 ,
  588, 589, 590, 592, 593, 597, 598, 599, 600, 602, 603, 605, 606, 607, 609, 611 ,
  612, 614, 615, 616, 617, 618, 620, 621, 622, 623, 624, 625, 626, 627, 629, 630 ,
  632, 633, 635, 636, 637, 640, 641, 642, 644, 650, 651, 652, 653, 655, 656, 657 ,
  658, 660, 661, 662, 663, 664, 665, 666, 667, 668, 669, 670, 671, 672, 673, 675 ,
  677, 678, 679, 680, 681, 682, 685, 686, 687, 688, 689, 690, 692, 693, 697, 698 ,
  699, 700, 702, 703, 705, 706, 707, 709, 711, 712, 714, 715, 716, 717, 718, 720 ,
  721, 722, 723, 724, 725, 726, 727, 729, 730, 732, 733, 735, 736, 737, 740, 741 ,
  742, 744, 750, 751, 752, 753, 755, 756, 757, 758, 760, 761, 762, 763, 764, 765 ,
  766, 767, 768, 769, 770, 771, 772, 773, 775, 777, 778, 779, 780, 781, 782, 785 ,
  786, 787, 788, 789, 790, 792, 793, 797, 798, 799, 1100, 1106, 1110, 1111, 1112, 1113 ,
  1114, 1115, 1116, 1117, 1118, 1121, 1122, 1131, 1133, 1134, 1136, 1138, 1143, 1144, 1146, 1151 ,
  1155, 1160, 1161, 1163, 1164, 1166, 1168, 1171, 1177, 1181, 1183, 1186, 1188, 1300, 1306, 1310 ,
  1311, 1312, 1313, 1314, 1315, 1316, 1317, 1318, 1321, 1322, 1331, 1333, 1334, 1336, 1338, 1343 ,
  1344, 1346, 1351, 1355, 1360, 1363, 1364, 1366, 1368, 1371, 1377, 1381, 1383, 1386, 1388, 1600 ,
  1606, 1610, 1611, 1612, 1613, 1614, 1615, 1616, 1617, 1618, 1621, 1622, 1631, 1633, 1634, 1636 ,
  1638, 1643, 1644, 1646, 1655, 1660, 1664, 1666, 1668, 1671, 1677, 1681, 1683, 1686, 1688, 1800 ,
  1806, 1810, 1811, 1812, 1813, 1814, 1815, 1816, 1817, 1818, 1821, 1822, 1831, 1833, 1834, 1836 ,
  1838, 1843, 1844, 1846, 1851, 1855, 1860, 1863, 1864, 1866, 1868, 1871, 1877, 1881, 1883, 1886 ,
  1888, 2000, 2002, 2003, 2005, 2006, 2007, 2009, 2011, 2012, 2014, 2015, 2016, 2017, 2018, 2020 ,
  2021, 2022, 2023, 2024, 2025, 2026, 2027, 2029, 2030, 2032, 2033, 2035, 2036, 2037, 2040, 2041 ,
  2042, 2044, 2050, 2051, 2052, 2053, 2055, 2056, 2057, 2058, 2060, 2061, 2062, 2063, 2064, 2065 ,
  2066, 2067, 2068, 2069, 2070, 2071, 2072, 2073, 2075, 2077, 2078, 2079, 2080, 2081, 2082, 2085 ,
  2086, 2087, 2088, 2089, 2090, 2092, 2093, 2097, 2098, 2099, 2200, 2202, 2203, 2205, 2206, 2207 ,
  2209, 2211, 2212, 2214, 2215, 2216, 2217, 2218, 2220, 2221, 2222, 2223, 2224, 2225, 2226, 2227 ,
  2229, 2230, 2232, 2233, 2235, 2236, 2237, 2240, 2241, 2242, 2244, 2250, 2251, 2252, 2253, 2255 ,
  2256, 2257, 2258, 2260, 2261, 2262, 2263, 2264, 2265, 2266, 2267, 2268, 2269, 2270, 2271, 2272 ,
  2273, 2275, 2277, 2278, 2279, 2280, 2281, 2282, 2285, 2286, 2287, 2288, 2289, 2290, 2292, 2293 ,
  2297, 2298, 2299, 2300, 2302, 2303, 2305, 2306, 2307, 2309, 2311, 2312, 2314, 2315, 2316, 2317 ,
  2318, 2320, 2321, 2322, 2323, 2324, 2325, 2326, 2327, 2329, 2330, 2332, 2333, 2335, 2336, 2337 ,
  2340, 2341, 2342, 2344, 2350, 2351, 2352, 2353, 2355, 2356, 2357, 2358, 2360, 2361, 2362, 2363 ,
  2364, 2365, 2366, 2367, 2368, 2369, 2370, 2371, 2372, 2373, 2375, 2377, 2378, 2379, 2380, 2381 ,
  2382, 2385, 2386, 2387, 2388, 2389, 2390, 2392, 2393, 2397, 2398, 2399, 2500, 2502, 2503, 2505 ,
  2506, 2507, 2509, 2511, 2512, 2514, 2515, 2516, 2517, 2518, 2520, 2521, 2522, 2523, 2524, 2525 ,
  2526, 2527, 2529, 2530, 2532, 2533, 2535, 2536, 2537, 2540, 2541, 2542, 2544, 2550, 2551, 2552 ,
  2553, 2555, 2556, 2557, 2558, 2560, 2561, 2562, 2563, 2564, 2565, 2566, 2567, 2568, 2569, 2570 ,
  2571, 2572, 2573, 2575, 2577, 2578, 2579, 2580, 2581, 2582, 2585, 2586, 2587, 2588, 2589, 2590 ,
  2592, 2593, 2597, 2598, 2599, 2600, 2602, 2603, 2605, 2606, 2607, 2609, 2611, 2612, 2614, 2615 ,
  2616, 2617, 2618, 2620, 2621, 2622, 2623, 2624, 2625, 2626, 2627, 2629, 2630, 2632, 2633, 2635 ,
  2636, 2637, 2640, 2641, 2642, 2644, 2650, 2651, 2652, 2653, 2655, 2656, 2657, 2658, 2660, 2661 ,
  2662, 2663, 2664, 2665, 2666, 2667, 2668, 2669, 2670, 2671, 2672, 2673, 2675, 2677, 2678, 2679 ,
  2680, 2681, 2682, 2685, 2686, 2687, 2688, 2689, 2690, 2692, 2693, 2697, 2698, 2699, 2700, 2702 ,
  2703, 2705, 2706, 2707, 2709, 2711, 2712, 2714, 2715, 2716, 2717, 2718, 2720, 2721, 2722, 2723 ,
  2724, 2725, 2726, 2727, 2729, 2730, 2732, 2733, 2735, 2736, 2737, 2740, 2741, 2742, 2744, 2750 ,
  2751, 2752, 2753, 2755, 2756, 2757, 2758, 2760, 2761, 2762, 2763, 2764, 2765, 2766, 2767, 2768 ,
  2769, 2770, 2771, 2772, 2773, 2775, 2777, 2778, 2779, 2780, 2781, 2782, 2785, 2786, 2787, 2788 ,
  2789, 2790, 2792, 2793, 2797, 2798, 2799, 3000, 3002, 3003, 3005, 3006, 3007, 3009, 3011, 3012 ,
  3014, 3015, 3016, 3017, 3018, 3020, 3021, 3022, 3023, 3024, 3025, 3026, 3027, 3029, 3030, 3032 ,
  3033, 3035, 3036, 3037, 3040, 3041, 3042, 3044, 3050, 3051, 3052, 3053, 3055, 3056, 3057, 3058 ,
  3060, 3061, 3062, 3063, 3064, 3065, 3066, 3067, 3068, 3069, 3070, 3071, 3072, 3073, 3075, 3077 ,
  3078, 3079, 3080, 3081, 3082, 3085, 3086, 3087, 3088, 3089, 3090, 3092, 3093, 3097, 3098, 3099 ,
  3100, 3106, 3110, 3111, 3112, 3113, 3114, 3115, 3116, 3117, 3118, 3121, 3122, 3131, 3133, 3134 ,
  3136, 3138, 3143, 3144, 3146, 3151, 3155, 3160, 3163, 3164, 3166, 3168, 3171, 3177, 3181, 3183 ,
  3186, 3188, 3200, 3202, 3203, 3205, 3206, 3207, 3209, 3211, 3212, 3214, 3215, 3216, 3217, 3218 ,
  3220, 3221, 3222, 3223, 3224, 3225, 3226, 3227, 3229, 3230, 3232, 3233, 3235, 3236, 3237, 3240 ,
  3241, 3242, 3244, 3250, 3251, 3252, 3253, 3255, 3256, 3257, 3258, 3260, 3261, 3262, 3263, 3264 ,
  3265, 3266, 3267, 3268, 3269, 3270, 3271, 3272, 3273, 3275, 3277, 3278, 3279, 3280, 3281, 3282 ,
  3285, 3286, 3287, 3288, 3289, 3290, 3292, 3293, 3297, 3298, 3299, 3300, 3302, 3303, 3305, 3306 ,
  3307, 3309, 3310, 3311, 3312, 3313, 3314, 3315, 3316, 3317, 3318, 3320, 3321, 3322, 3323, 3324 ,
  3325, 3326, 3327, 3329, 3330, 3331, 3332, 3333, 3334, 3335, 3336, 3337, 3338, 3340, 3341, 3342 ,
  3343, 3344, 3346, 3350, 3351, 3352, 3353, 3355, 3356, 3357, 3358, 3360, 3361, 3362, 3363, 3364 ,
  3365, 3366, 3367, 3368, 3369, 3370, 3371, 3372, 3373, 3375, 3377, 3378, 3379, 3380, 3381, 3382 ,
  3383, 3385, 3386, 3387, 3388, 3389, 3390, 3392, 3393, 3397, 3398, 3399, 3500, 3502, 3503, 3505 ,
  3506, 3507, 3509, 3511, 3512, 3514, 3515, 3516, 3517, 3518, 3520, 3521, 3522, 3523, 3524, 3525 ,
  3526, 3527, 3529, 3530, 3532, 3533, 3535, 3536, 3537, 3540, 3541, 3542, 3544, 3550, 3551, 3552 ,
  3553, 3555, 3556, 3557, 3558, 3560, 3561, 3562, 3563, 3564, 3565, 3566, 3567, 3568, 3569, 3570 ,
  3571, 3572, 3573, 3575, 3577, 3578, 3579, 3580, 3581, 3582, 3585, 3586, 3587, 3588, 3589, 3590 ,
  3592, 3593, 3597, 3598, 3599, 3600, 3602, 3603, 3605, 3606, 3607, 3609, 3610, 3611, 3612, 3613 ,
  3614, 3615, 3616, 3617, 3618, 3620, 3621, 3622, 3623, 3624, 3625, 3626, 3627, 3629, 3630, 3631 ,
  3632, 3633, 3634, 3635, 3636, 3637, 3638, 3640, 3641, 3642, 3643, 3644, 3646, 3650, 3651, 3652 ,
  3653, 3655, 3656, 3657, 3658, 3660, 3661, 3662, 3663, 3664, 3665, 3666, 3667, 3668, 3669, 3670 ,
  3671, 3672, 3673, 3675, 3677, 3678, 3679, 3680, 3681, 3682, 3683, 3685, 3686, 3687, 3688, 3689 ,
  3690, 3692, 3693, 3697, 3698, 3699, 3700, 3702, 3703, 3705, 3706, 3707, 3709, 3711, 3712, 3714 ,
  3715, 3716, 3717, 3718, 3720, 3721, 3722, 3723, 3724, 3725, 3726, 3727, 3729, 3730, 3732, 3733 ,
  3735, 3736, 3737, 3740, 3741, 3742, 3744, 3750, 3751, 3752, 3753, 3755, 3756, 3757, 3758, 3760 ,
  3761, 3762, 3763, 3764, 3765, 3766, 3767, 3768, 3769, 3770, 3771, 3772, 3773, 3775, 3777, 3778 ,
  3779, 3780, 3781, 3782, 3785, 3786, 3787, 3788, 3789, 3790, 3792, 3793, 3797, 3798, 3799, 3800 ,
  3806, 3810, 3811, 3812, 3813, 3814, 3815, 3816, 3817, 3818, 3821, 3822, 3831, 3833, 3834, 3836 ,
  3838, 3843, 3844, 3846, 3851, 3855, 3860, 3864, 3866, 3868, 3871, 3877, 3881, 3883, 3886, 3888 ,
  5000, 5002, 5003, 5005, 5006, 5007, 5009, 5011, 5012, 5015, 5016, 5017, 5018, 5019, 5020, 5021 ,
  5022, 5023, 5024, 5025, 5026, 5027, 5029, 5030, 5031, 5032, 5033, 6100, 6106, 6110, 6111, 6112 ,
  6113, 6114, 6115, 6116, 6117, 6118, 6121, 6122, 6131, 6133, 6134, 6136, 6138, 6143, 6144, 6146 ,
  6151, 6155, 6160, 6163, 6164, 6166, 6168, 6171, 6177, 6181, 6183, 6186, 6188, 6300, 6306, 6310 ,
  6311, 6312, 6313, 6314, 6315, 6316, 6317, 6318, 6321, 6322, 6331, 6333, 6334, 6336, 6338, 6343 ,
  6344, 6346, 6351, 6355, 6360, 6363, 6364, 6366, 6368, 6371, 6377, 6381, 6383, 6386, 6388, 6600 ,
  6606, 6610, 6611, 6612, 6613, 6614, 6615, 6616, 6617, 6618, 6621, 6622, 6631, 6633, 6634, 6636 ,
  6638, 6643, 6644, 6646, 6651, 6655, 6660, 6664, 6666, 6668, 6671, 6677, 6681, 6683, 6686, 6688 ,
  6800, 6806, 6810, 6811, 6812, 6813, 6814, 6815, 6816, 6817, 6818, 6821, 6822, 6831, 6833, 6834 ,
  6836, 6838, 6843, 6844, 6846, 6851, 6855, 6860, 6864, 6866, 6868, 6871, 6877, 6881, 6883, 6886 ,
  6888, 8100, 8106, 8110, 8111, 8112, 8113, 8114, 8115, 8116, 8117, 8118, 8121, 8122, 8131, 8133 ,
  8134, 8136, 8138, 8143, 8144, 8146, 8151, 8155, 8160, 8163, 8164, 8166, 8168, 8171, 8177, 8181 ,
  8183, 8186, 8188, 8300, 8306, 8310, 8311, 8312, 8313, 8314, 8315, 8316, 8317, 8318, 8321, 8322 ,
  8331, 8333, 8334, 8336, 8338, 8343, 8344, 8346, 8351, 8355, 8360, 8364, 8366, 8368, 8371, 8377 ,
  8381, 8383, 8386, 8388, 8600, 8606, 8610, 8611, 8612, 8613, 8614, 8615, 8616, 8617, 8618, 8621 ,
  8622, 8631, 8633, 8634, 8636, 8638, 8643, 8644, 8646, 8651, 8655, 8660, 8664, 8666, 8668, 8671 ,
  8677, 8681, 8683, 8686, 8688, 8800, 8806, 8810, 8811, 8812, 8813, 8814, 8815, 8816, 8817, 8818 ,
  8821, 8822, 8831, 8833, 8834, 8836, 8838, 8843, 8844, 8846, 8851, 8855, 8860, 8863, 8865, 8868 ,
  8871, 8877, 8881, 8883, 8886, 8888
];
const BLOCKED = new Set(RESERVED_NUMBERS);
const selected = new Set();


const availableEl = document.getElementById("availableCount");
const blockedEl = document.getElementById("blockedCount");
const progressPercentEl = document.getElementById("progressPercent");
const progressFillEl = document.getElementById("progressFill");
const soldPercentEl = document.getElementById("soldPercent");
const availablePercentEl = document.getElementById("availablePercent");
function updateInventoryStats(){
  const blockedCount = BLOCKED.size;
  const availableCount = TOTAL - blockedCount;
  const percent = Math.round((blockedCount / TOTAL) * 100);
  if(availableEl) availableEl.textContent = availableCount.toLocaleString("es-CO");
  if(blockedEl) blockedEl.textContent = blockedCount.toLocaleString("es-CO");
  if(progressPercentEl) progressPercentEl.textContent = percent;
  if(soldPercentEl) soldPercentEl.textContent = percent + "%";
  if(availablePercentEl) availablePercentEl.textContent = (100 - percent) + "%";
  if(progressFillEl) progressFillEl.style.width = percent + "%";
}
updateInventoryStats();

const grid=document.getElementById("numbers");
const numberSearch=document.getElementById("numberSearch");
const resultsLabel=document.getElementById("resultsLabel");
let activeFilter="all";
const numberButtons=new Map();
const selectedCount=document.getElementById("selectedCount");
const selectedText=document.getElementById("selectedText");
const totalPrice=document.getElementById("totalPrice");
const reserveBtn=document.getElementById("reserveBtn");
const stickyCheckout=document.getElementById("stickyCheckout");
const stickyNumbers=document.getElementById("stickyNumbers");
const stickyCount=document.getElementById("stickyCount");
const stickyTotal=document.getElementById("stickyTotal");
const stickyPayBtn=document.getElementById("stickyPayBtn");

function fmt(n){return String(n).padStart(4,"0");}
function money(value){return "$"+value.toLocaleString("es-CO")+" COP";}

/* Promoción: 1 boleta = $50.000 COP; cada grupo de 5 = $95.000 COP.
   Los números adicionales fuera de grupos completos de 5 cuestan $50.000 cada uno. */
function calculatePrice(count){
  const groupsOfFive = Math.floor(count / 5);
  const remaining = count % 5;
  return groupsOfFive * 95000 + remaining * 50000;
}

function render(){
 const frag=document.createDocumentFragment();
 for(let n=1;n<=TOTAL;n++){
  const b=document.createElement("button");
  b.type="button";
  b.className="number "+(BLOCKED.has(n)?"unavailable":"available");
  b.textContent=fmt(n);
  if(BLOCKED.has(n)){
   b.disabled=true;b.title="No disponible";
  }else{
   b.title="Seleccionar número";
   b.addEventListener("click",()=>toggle(n,b));
  }
  numberButtons.set(n,b);
  frag.appendChild(b);
 }
 grid.appendChild(frag);
 applyNumberFilters();
}

function toggle(n,b){
 if(BLOCKED.has(n)) return;
 if(selected.has(n)){selected.delete(n);b.classList.remove("selected");}
 else{selected.add(n);b.classList.add("selected");}
 update();
 if(activeFilter==="selected") applyNumberFilters();
} 

function applyNumberFilters(){
 const query=(numberSearch?.value||"").replace(/\D/g,"").slice(0,4);
 let visible=0;
 numberButtons.forEach((button,n)=>{
   const isBlocked=BLOCKED.has(n);
   const matchesQuery=!query || fmt(n).includes(query);
   const matchesFilter=activeFilter==="all" ||
     (activeFilter==="available" && !isBlocked) ||
     (activeFilter==="blocked" && isBlocked) ||
     (activeFilter==="selected" && selected.has(n));
   const show=matchesQuery && matchesFilter;
   button.hidden=!show;
   if(show) visible++;
 });
 if(resultsLabel) resultsLabel.textContent=`Mostrando ${visible.toLocaleString("es-CO")} de 10.000 números`;
}

function update(){
 const nums=[...selected].sort((a,b)=>a-b);
 const count=nums.length;
 const price=calculatePrice(count);

 selectedCount.textContent=count;
 selectedText.textContent=count
  ? "🎟️ Números seleccionados: "+nums.map(fmt).join(", ")
  : "Aún no has seleccionado números.";

 totalPrice.textContent=money(price);
 reserveBtn.textContent=count
  ? `💳 PAGAR — ${money(price)}`
  : "💳 PAGAR — $0 COP";
 reserveBtn.disabled=!count;

 // Barra inferior: aparece automáticamente cuando hay una selección.
 if(stickyCheckout){
   stickyCheckout.classList.toggle("show", count>0);
   stickyNumbers.textContent=count
     ? nums.map(fmt).join(", ")
     : "Selecciona tus números";
   stickyCount.textContent=count;
   stickyTotal.textContent=money(price);
   stickyPayBtn.disabled=!count;
   stickyPayBtn.textContent=count ? `💳 PAGAR — ${money(price)}` : "💳 PAGAR";
 }


}

function openPaymentModal(){
 if(!selected.size){
   alert("🎟️ Selecciona al menos un número disponible.");
   return;
 }
 const nums=[...selected].sort((a,b)=>a-b);
 const price=calculatePrice(nums.length);
 const modalNumbers = document.getElementById('modalNumbers');
 const modalCount = document.getElementById('modalCount');
 const modalTotal = document.getElementById('modalTotal');
 const paymentModal = document.getElementById('paymentModal');
 if(!modalNumbers || !modalCount || !modalTotal || !paymentModal){
   alert('No se pudo abrir el resumen de pago. Recarga la página e inténtalo de nuevo.');
   return;
 }
 // Escribe el resumen completo antes de mostrar el modal.
 modalNumbers.textContent = nums.map(fmt).join(', ');
 modalCount.textContent = String(nums.length);
 modalTotal.textContent = money(price);

 paymentModal.classList.add('show');
 paymentModal.setAttribute('aria-hidden','false');
 document.body.classList.add('modal-open');
}

function closePaymentModal(){
 document.getElementById('paymentModal').classList.remove('show');
 document.getElementById('paymentModal').setAttribute('aria-hidden','true');
 document.body.classList.remove('modal-open');
}

document.getElementById('closePaymentModal').onclick=closePaymentModal;
document.getElementById('paymentModalBackdrop').onclick=closePaymentModal;

document.addEventListener('keydown',(e)=>{
 if(e.key==='Escape') closePaymentModal();
});

function openWhatsApp(message){
 const phone = String(WHATSAPP).replace(/\D/g, "");
 const text = encodeURIComponent(message);
 const url = `https://api.whatsapp.com/send?phone=${phone}&text=${text}`;
 // Usamos location en vez de window.open para evitar que el navegador bloquee la ventana emergente.
 window.location.href = url;
}

document.getElementById('modalWhatsappBtn').onclick=()=>{
 const nums=[...selected].sort((a,b)=>a-b).map(fmt).join(", ");
 const price=calculatePrice(selected.size);
 const msg=`Hola, quiero confirmar mis números de la rifa.\n\n🎟️ Números: ${nums}\n🔢 Cantidad: ${selected.size}\n💰 Total: ${money(price)}\n🟣 Nequi\nTitular: Pablo González\nLlave Bre-B: 301 354 9794\n📲 Realicé el pago por medio de Nequi usando la Llave Bre-B y envío el comprobante para confirmar la compra y solicitar mi factura.`;
 openWhatsApp(msg);
};

document.getElementById("clearBtn").onclick=()=>{
 selected.clear();
 document.querySelectorAll(".number.selected").forEach(x=>x.classList.remove("selected"));
 update();
 applyNumberFilters();
};

numberSearch?.addEventListener("input",applyNumberFilters);
document.querySelectorAll(".filter-tab").forEach(tab=>{
 tab.addEventListener("click",()=>{
   activeFilter=tab.dataset.filter;
   document.querySelectorAll(".filter-tab").forEach(item=>item.classList.toggle("active",item===tab));
   applyNumberFilters();
 });
});

reserveBtn.onclick=openPaymentModal;
stickyPayBtn.onclick=openPaymentModal;
document.getElementById("whatsappBtn").onclick=()=>{
 const price=calculatePrice(selected.size);
 const nums=[...selected].sort((a,b)=>a-b).map(fmt).join(", ");
 const msg=selected.size
   ? `Hola, quiero enviar mis números para la rifa.\n\n🎟️ Números: ${nums}\n💰 Total: ${money(price)}.\n📲 Estos son los números que deseo solicitar.`
   : "Hola, quiero enviar mis números para la rifa. Estos son los números que deseo solicitar.";
 openWhatsApp(msg);
};

document.querySelectorAll(".copy-btn").forEach(btn=>{
 btn.addEventListener("click", async ()=>{
  const target=document.getElementById(btn.dataset.copy);
  const value=target ? target.textContent.trim() : "";
  try { await navigator.clipboard.writeText(value); }
  catch(e) { const field=document.createElement("textarea"); field.value=value; document.body.appendChild(field); field.select(); document.execCommand("copy"); field.remove(); }
  const old=btn.textContent; btn.textContent="✅ ¡Copiado!"; btn.classList.add("copied");
  setTimeout(()=>{btn.textContent=old;btn.classList.remove("copied");},1600);
 });
});
document.querySelectorAll('.socials a:first-child, .footer-links a:first-child').forEach(a=>a.href=X_URL);
update();
render();
