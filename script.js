// ===============================
// CONFIGURACIÓN: CAMBIA ESTOS DATOS
// ===============================
const WHATSAPP = "573216513686"; // WhatsApp de atención, con código de país
const X_URL = "https://x.com/"; // Enlace genérico hasta configurar tus redes
const BANK_KEY = "29700056307";
const BANK_NAME = "Emeli Rodríguez";
// ===============================

const TOTAL = 10000;

/*
  NÚMEROS MARCADOS COMO VENDIDOS / NO DISPONIBLES
  ----------------------------------------------
  Se conservan los números que ya estaban marcados:
  6001–6499 y 6600–7423.
  Además, se agregan los números solicitados previamente y los 600 números nuevos indicados.
*/
const RESERVED_NUMBERS = [
  ...Array.from({length: 499}, (_, i) => 6001 + i),
  ...Array.from({length: 824}, (_, i) => 6600 + i),
  ...Array.from({length: 1323}, (_, i) => 1000 + i),
  ...Array.from({length: 600}, (_, i) => 100 + i),
  // Números solicitados como vendidos: 2323–2999, 4000–4990 y 5000–5922.
  ...Array.from({length: 677}, (_, i) => 2323 + i),
  ...Array.from({length: 991}, (_, i) => 4000 + i),
  ...Array.from({length: 923}, (_, i) => 5000 + i),
  // Números enviados como vendidos: 9000–9999, excepto 9061.
  ...Array.from({length: 1000}, (_, i) => 9000 + i).filter(n => n !== 9061),
  // 600 números adicionales solicitados como vendidos.
  700, 701, 702, 703, 704, 705, 706, 707, 708, 709, 710, 711, 712, 713, 714, 715, 716, 717, 718, 719, 720, 721, 722, 723, 724, 725, 726, 727, 728, 729, 730, 731, 732, 733, 734, 735, 736, 737, 738, 739, 740, 741, 742, 743, 744, 745, 746, 747, 748, 749, 750, 751, 752, 753, 754, 755, 756, 757, 758, 759, 760, 761, 762, 763, 764, 765, 766, 767, 768, 769, 770, 771, 772, 773, 774, 775, 776, 777, 778, 779, 780, 781, 782, 783, 784, 785, 786, 787, 788, 789, 790, 791, 792, 793, 794, 795, 796, 797, 798, 799, 800, 801, 802, 803, 804, 805, 806, 807, 808, 809, 810, 811, 812, 813, 814, 815, 817, 818, 821, 822, 823, 824, 825, 826, 827, 828, 829, 830, 838, 839, 840, 841, 842, 843, 844, 846, 847, 848, 849, 860, 861, 862, 864, 865, 866, 867, 868, 869, 870, 871, 872, 874, 875, 876, 877, 878, 879, 880, 881, 882, 883, 884, 886, 887, 888, 890, 891, 892, 893, 894, 896, 897, 899, 900, 902, 903, 904, 905, 906, 907, 908, 909, 920, 922, 924, 925, 926, 927, 929, 940, 942, 944, 945, 946, 947, 949, 950, 952, 954, 955, 956, 957, 959, 960, 962, 964, 965, 966, 967, 969, 970, 972, 974, 975, 976, 977, 979, 990, 992, 994, 995, 996, 997, 999, 4991, 4992, 4993, 4994, 4995, 4996, 4997, 4998, 4999, 5924, 5925, 5926, 5927, 5929, 5940, 5942, 5944, 5945, 5946, 5947, 5949, 5950, 5952, 5954, 5955, 5956, 5957, 5959, 5960, 5962, 5964, 5965, 5966, 5967, 5969, 5970, 5972, 5974, 5975, 5976, 5977, 5979, 5982, 5983, 5984, 5985, 5986, 5987, 5988, 5989, 5990, 5992, 5994, 5995, 5996, 5997, 5999, 6000, 6500, 7424, 7425, 7426, 7427, 7428, 7429, 7430, 7431, 7432, 7433, 7434, 7435, 7436, 7437, 7438, 7439, 7440, 7441, 7442, 7443, 7444, 7445, 7446, 7447, 7448, 7449, 7450, 7451, 7452, 7453, 7454, 7455, 7456, 7457, 7458, 7459, 7460, 7461, 7462, 7463, 7464, 7465, 7466, 7467, 7468, 7469, 7470, 7471, 7472, 7473, 7474, 7475, 7476, 7477, 7478, 7479, 7480, 7483, 7484, 7485, 7487, 7488, 7489, 7490, 7491, 7492, 7493, 7494, 7495, 7496, 7497, 7498, 7499, 7500, 7531, 7533, 7534, 7535, 7537, 7538, 7539, 7543, 7544, 7545, 7547, 7548, 7549, 7553, 7554, 7555, 7557, 7558, 7559, 7573, 7574, 7575, 7577, 7578, 7579, 7583, 7584, 7585, 7587, 7588, 7589, 7593, 7594, 7595, 7597, 7598, 7599, 7733, 7734, 7735, 7737, 7738, 7739, 7743, 7744, 7745, 7747, 7748, 7749, 7753, 7754, 7755, 7757, 7758, 7759, 7773, 7774, 7775, 7778, 7779, 7783, 7784, 7785, 7787, 7788, 7789, 7793, 7794, 7795, 7797, 7798, 7799, 7833, 7834, 7835, 7837, 7838, 7839, 7843, 7844, 7845, 7933, 7934, 7935, 7937, 7938, 7939, 7943, 7944, 7945, 7947, 7948, 7949, 7953, 7954, 7955, 7957, 7958, 7959, 7973, 7974, 7975, 7977, 7978, 7979, 7983, 7984, 7985, 7988, 7989, 7993, 7994, 7995, 7997, 7998, 7999, 8333, 8334, 8335, 8337, 8338, 8339, 8343, 8344, 8345, 8347, 8348, 8349, 8353, 8354, 8355, 8357, 8358, 8359, 8373, 8374, 8375, 8377, 8378, 8379, 8383, 8384, 8385, 8387, 8388, 8389, 8393, 8394, 8397, 8398, 8399, 8433, 8434, 8435, 8437, 8438, 8439, 8443, 8444, 8445, 8447, 8448, 8449, 8453, 8454, 8455, 8457, 8458, 8459, 8473, 8474, 8475, 8477, 8478, 8479, 8483, 8484, 8485, 8487, 8488, 8489, 8493, 8494, 8495, 8497, 8498, 8499, 8533, 8534, 8535, 8537, 8538, 8539, 8543, 8544, 8545, 8547, 8548, 8549, 8553, 8554, 8555, 8557, 8558, 8559, 8573, 8574, 8575, 8577, 8578, 8579, 8583, 8584, 8585, 8587, 8589, 8593, 8594, 8595, 8597, 8598, 8599, 8733, 8734, 8735, 8737, 8738, 8739, 8743, 8744, 8745, 8747, 8748, 8749, 8753, 8754, 8755, 8757, 8758, 8759, 8773, 8774, 8775
];
/* Números adicionales enviados para marcar como vendidos. */
const USER_SOLD_NUMBERS = [10, 12, 14, 16, 17, 21, 23, 24, 26, 27, 32, 34, 38, 41, 43, 44, 60, 61, 62, 67, 72, 73, 76, 83, 816, 819, 820, 831, 832, 833, 834, 835, 836, 837, 845, 850, 851, 863, 873, 885, 889, 895, 901, 910, 911, 912, 913, 914, 915, 916, 917, 918, 919, 921, 923, 928, 930, 931, 933, 934, 936, 938, 939, 941, 943, 948, 961, 963, 968, 971, 978, 980, 981, 983, 984, 985, 986, 987, 988, 991, 993, 3000, 3001, 3002, 3003, 3004, 3006, 3007, 3008, 3009, 3010, 3011, 3012, 3013, 3014, 3015, 3016, 3017, 3018, 3019, 3020, 3021, 3022, 3023, 3024, 3025, 3026, 3027, 3028, 3029, 3030, 3031, 3032, 3033, 3034, 3035, 3036, 3037, 3038, 3039, 3040, 3041, 3042, 3043, 3044, 3045, 3046, 3047, 3048, 3049, 3050, 3055, 3057, 3060, 3061, 3062, 3063, 3064, 3065, 3066, 3067, 3068, 3069, 3070, 3071, 3072, 3073, 3074, 3075, 3076, 3077, 3078, 3079, 3080, 3081, 3082, 3083, 3084, 3086, 3087, 3088, 3090, 3091, 3092, 3093, 3094, 3095, 3096, 3097, 3099, 3100, 3101, 3102, 3103, 3104, 3105, 3106, 3107, 3108, 3109, 3110, 3111, 3112, 3113, 3114, 3115, 3116, 3117, 3118, 3119, 3120, 3121, 3122, 3123, 3124, 3125, 3126, 3127, 3128, 3129, 3130, 3131, 3132, 3133, 3134, 3135, 3136, 3137, 3138, 3139, 3140, 3141, 3142, 3143, 3144, 3145, 3146, 3147, 3148, 3149, 3150, 3155, 3157, 3160, 3161, 3162, 3163, 3164, 3165, 3166, 3167, 3168, 3169, 3170, 3171, 3172, 3173, 3174, 3175, 3176, 3177, 3178, 3179, 3180, 3181, 3182, 3183, 3184, 3185, 3186, 3187, 3188, 3190, 3195, 3196, 3197, 3199, 3200, 3201, 3202, 3203, 3204, 3206, 3207, 3208, 3209, 3210, 3211, 3212, 3213, 3214, 3215, 3216, 3217, 3219, 3220, 3221, 3222, 3223, 3224, 3225, 3226, 3227, 3228, 3229, 3230, 3231, 3232, 3233, 3234, 3235, 3236, 3237, 3238, 3239, 3240, 3241, 3242, 3243, 3244, 3245, 3246, 3247, 3248, 3249, 3250, 3251, 3252, 3255, 3257, 3258, 3259, 3260, 3261, 3262, 3263, 3264, 3265, 3266, 3267, 3268, 3270, 3271, 3272, 3273, 3274, 3275, 3276, 3277, 3278, 3279, 3280, 3281, 3282, 3283, 3284, 3285, 3286, 3287, 3288, 3290, 3291, 3292, 3293, 3294, 3295, 3296, 3297, 3299, 3300, 3301, 3302, 3303, 3304, 3308, 3309, 3311, 3312, 3313, 3314, 3316, 3317, 3319, 3320, 3321, 3322, 3323, 3324, 3325, 3326, 3327, 3328, 3329, 3330, 3331, 3332, 3333, 3334, 3335, 3336, 3337, 3338, 3339, 3340, 3341, 3342, 3343, 3344, 3345, 3346, 3347, 3348, 3349, 3350, 3351, 3352, 3353, 3354, 3355, 3356, 3357, 3358, 3359, 3360, 3361, 3362, 3363, 3364, 3365, 3366, 3367, 3368, 3369, 3370, 3371, 3372, 3373, 3374, 3375, 3376, 3377, 3378, 3379, 3380, 3381, 3382, 3383, 3384, 3385, 3386, 3387, 3388, 3389, 3390, 3391, 3392, 3393, 3394, 3395, 3400, 3401, 3402, 3404, 3406, 3407, 3410, 3411, 3412, 3414, 3416, 3417, 3418, 3420, 3421, 3422, 3424, 3426, 3427, 3428, 3434, 3439, 3440, 3441, 3442, 3444, 3446, 3447, 3448, 3449, 3450, 3451, 3452, 3454, 3455, 3456, 3457, 3458, 3460, 3461, 3462, 3464, 3466, 3467, 3468, 3469, 3470, 3471, 3472, 3474, 3476, 3477, 3478, 3479, 3480, 3481, 3482, 3484, 3486, 3487, 3488, 3490, 3491, 3492, 3494, 3496, 3497, 3499, 3500, 3605, 3606, 3607, 3608, 3609, 3610, 3611, 3612, 3614, 3616, 3617, 3618, 3620, 3621, 3622, 3624, 3626, 3627, 3631, 3632, 3640, 3641, 3642, 3644, 3646, 3647, 3648, 3649, 3650, 3651, 3660, 3661, 3662, 3664, 3666, 3667, 3668, 3670, 3671, 3672, 3674, 3676, 3677, 3678, 3680, 3681, 3683, 3684, 3686, 3690, 3691, 3694, 3696, 3697, 3699, 3700, 3701, 3702, 3704, 3706, 3707, 3708, 3710, 3711, 3712, 3714, 3716, 3717, 3718, 3720, 3721, 3722, 3724, 3726, 3727, 3730, 3731, 3732, 3733, 3740, 3741, 3742, 3744, 3746, 3747, 3748, 3749, 3760, 3761, 3762, 3764, 3766, 3767, 3768, 3769, 3770, 3771, 3772, 3774, 3775, 3776, 3777, 3778, 3779, 3780, 3781, 3782, 3783, 3784, 3787, 3788, 3790, 3791, 3792, 3794, 5933, 5935, 5938, 5939, 5951, 5953, 5958, 5980, 5981, 5991, 5993, 5998, 6501, 6502, 6503, 6504, 6505, 6506, 6507, 6508, 6509, 6510, 6511, 6512, 6514, 6516, 6517, 6518, 6519, 6520, 6521, 6522, 6523, 6524, 6525, 6526, 6527, 6528, 6529, 6540, 6541, 6542, 6543, 6544, 6546, 6547, 6550, 6551, 6552, 6553, 6554, 6555, 6556, 6557, 6558, 6559, 6560, 6561, 6562, 6563, 6564, 6565, 6566, 6567, 6570, 6571, 6572, 6573, 6574, 6576, 6577, 6578, 6580, 6581, 6582, 6583, 6584, 6585, 6586, 6587, 6588, 6589, 6590, 6591, 6592, 6593, 6594, 6595, 6598, 6599, 7481, 7501, 7502, 7503, 7504, 7505, 7506, 7507, 7508, 7509, 7510, 7511, 7512, 7513, 7514, 7515, 7516, 7517, 7518, 7519, 7520, 7521, 7522, 7523, 7524, 7525, 7526, 7527, 7528, 7529, 7530, 7532, 7536, 7540, 7541, 7542, 7546, 7550, 7551, 7552, 7556, 7560, 7561, 7562, 7563, 7564, 7565, 7566, 7567, 7568, 7569, 7570, 7571, 7572, 7576, 7581, 7590, 7591, 7592, 7596, 7600, 7601, 7602, 7603, 7604, 7605, 7606, 7607, 7608, 7609, 7610, 7611, 7612, 7613, 7614, 7615, 7616, 7617, 7618, 7619, 7620, 7621, 7622, 7623, 7624, 7625, 7626, 7627, 7628, 7629, 7630, 7631, 7632, 7633, 7634, 7635, 7636, 7637, 7638, 7639, 7640, 7641, 7642, 7643, 7644, 7645, 7646, 7647, 7648, 7649, 7650, 7651, 7652, 7653, 7654, 7655, 7656, 7657, 7658, 7659, 7660, 7661, 7662, 7663, 7664, 7665, 7666, 7667, 7668, 7669, 7670, 7671, 7672, 7673, 7674, 7675, 7676, 7677, 7678, 7679, 7680, 7681, 7682, 7683, 7684, 7686, 7687, 7688, 7690, 7691, 7692, 7693, 7694, 7695, 7696, 7697, 7698, 7699, 7700, 7701, 7702, 7703, 7704, 7705, 7706, 7707, 7708, 7709, 7710, 7711, 7712, 7713, 7714, 7715, 7716, 7717, 7718, 7719, 7720, 7721, 7722, 7723, 7724, 7725, 7726, 7727, 7728, 7729, 7730, 7731, 7732, 7736, 7740, 7741, 7742, 7746, 7750, 7751, 7752, 7756, 7760, 7761, 7762, 7763, 7764, 7765, 7766, 7767, 7768, 7769, 7770, 7771, 7772, 7776, 7777, 7780, 7781, 7782, 7786, 7790, 7791, 7792, 7796, 7800, 7801, 7802, 7803, 7804, 7805, 7806, 7807, 7808, 7809, 7810, 7811, 7812, 7813, 7814, 7815, 7816, 7817, 7818, 7820, 7821, 7822, 7823, 7824, 7825, 7826, 7827, 7828, 7829, 7830, 7831, 7832, 7840, 7846, 7847, 7848, 7849, 7850, 7851, 7852, 7853, 7854, 7855, 7856, 7857, 7858, 7859, 7860, 7861, 7862, 7863, 7864, 7865, 7866, 7870, 7871, 7872, 7873, 7874, 7875, 7876, 7877, 7878, 7879, 7880, 7881, 7882, 7884, 7886, 7887, 7888, 7900, 7901, 7902, 7903, 7904, 7906, 7907, 7908, 7910, 7911, 7912, 7913, 7914, 7916, 7917, 7918, 7920, 7960, 7961, 7962, 7963, 7964, 7966, 7967, 7968, 7970, 7971, 7972, 8011, 8012, 8016, 8017, 8018, 8021, 8022, 8026, 8027, 8028, 8061, 8062, 8066, 8067, 8068, 8070, 8071, 8072, 8076, 8077, 8078, 8080, 8081, 8082, 8086, 8087, 8088, 8111, 8112, 8116, 8117, 8118, 8121, 8122, 8126, 8127, 8128, 8141, 8142, 8147, 8148, 8161, 8162, 8166, 8167, 8168, 8171, 8172, 8176, 8177, 8178, 8181, 8182, 8186, 8187, 8188, 8211, 8212, 8216, 8217, 8218, 8221, 8222, 8226, 8227, 8228, 8261, 8262, 8266, 8267, 8268, 8271, 8272, 8276, 8277, 8278, 8281, 8282, 8286, 8287, 8288, 8601, 8602, 8606, 8607, 8608, 8611, 8612, 8616, 8617, 8618, 8621, 8622, 8626, 8627, 8661, 8662, 8666, 8667, 8668, 8671, 8672, 8676, 8677, 8678, 8681, 8682, 8686, 8687, 8688, 8701, 8702, 8706, 8707, 8711, 8712, 8716, 8717, 8718, 8721, 8722, 8726, 8727, 8728, 8761, 8762, 8766, 8767, 8768, 8770, 8771, 8772, 8776, 8777, 8781, 8782, 8786, 8787, 8788, 8811, 8812, 8816, 8817, 8821, 8822, 8826, 8827, 8828, 8861, 8862, 8866, 8867, 8871, 8872, 8876, 8877, 8878, 8881, 8882, 8886, 8887, 9061];
RESERVED_NUMBERS.push(...USER_SOLD_NUMBERS);
// DEMO: no se muestra inventario real ni se habilitan compras.
const DEMO_MODE = true;
const BLOCKED = new Set();
const selected = new Set();


const availableEl = document.getElementById("availableCount");
const blockedEl = document.getElementById("blockedCount");
const progressPercentEl = document.getElementById("progressPercent");
const progressFillEl = document.getElementById("progressFill");
function updateInventoryStats(){
  const blockedCount = BLOCKED.size;
  const availableCount = TOTAL - blockedCount;
  const percent = Math.round((blockedCount / TOTAL) * 100);
  if(availableEl) availableEl.textContent = availableCount.toLocaleString("es-CO");
  if(blockedEl) blockedEl.textContent = blockedCount.toLocaleString("es-CO");
  if(progressPercentEl) progressPercentEl.textContent = percent;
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
   stickyPayBtn.disabled=true;
   stickyPayBtn.textContent="VISTA PREVIA · SIN PAGOS";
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

document.getElementById('modalWhatsappBtn').disabled=true;
document.getElementById('modalWhatsappBtn').onclick=()=>{ 
 const nums=[...selected].sort((a,b)=>a-b).map(fmt).join(", ");
 const price=calculatePrice(selected.size);
 const msg=`Hola, quiero confirmar mis números de la rifa.\n\n🎟️ Números: ${nums}\n🔢 Cantidad: ${selected.size}\n💰 Total: ${money(price)}\n🏦 Bancolombia\nTitular: Emeli Rodríguez\nLlave Bre-B: 29700056307\nTipo de cuenta: Ahorros\n📲 Realicé el pago por medio de la Llave Bre-B y envío el comprobante para confirmar la compra y solicitar mi factura.`;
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

reserveBtn.onclick=()=>alert("Vista de prueba: no se aceptan pagos ni reservas.");
stickyPayBtn.onclick=()=>alert("Vista de prueba: no se aceptan pagos ni reservas.");
document.getElementById("whatsappBtn").disabled=true;
document.getElementById("whatsappBtn").textContent="VISTA PREVIA · SIN VENTAS";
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
