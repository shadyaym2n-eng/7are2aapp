(function () {
      const STORAGE_KEY = "hare2a_fitness_app_v1";
      const LEGACY_KEYS = ["forma_fitness_app_v3", "forma_fitness_app_v2", "forma_fitness_app_v1"];

      const CODE_COLORS = ["#06b6d4", "#10b981", "#f59e0b", "#3b82f6", "#ec4899", "#14b8a6"];

      const I18N = {
        ar: {
          brand: "حريقة",
          docTitle: "حريقة — جدول تمرينك الشخصي",
          tagline: "مدربك الشخصي: تمارين • سعرات • مساعد AI",
          otherLang: "English",
          light: "فاتح",
          dark: "داكن",
          tabLogin: "تسجيل دخول",
          tabRegister: "حساب جديد",
          loginIdentifier: "البريد الإلكتروني أو اسم المستخدم",
          loginIdentifierPh: "مثال: ahmed@example.com",
          loginPassword: "كلمة المرور",
          loginSubmit: "دخول",
          demoLogin: "دخول سريع بحساب تجريبي",
          savedAccounts: "حسابات محفوظة على هذا الجهاز:",
          loginErr: "البيانات غير صحيحة أو الحساب غير موجود",
          step1Label: "الخطوة 1 من 2 — بياناتك الشخصية",
          step2Label: "الخطوة 2 من 2 — مكان التمرين والأيام المتاحة",
          photoFallback: "صورة",
          photoTitle: "صورة البروفايل",
          photoSub: "اختياري — تقدر تغيّرها بعدين",
          photoPick: "اختيار صورة",
          firstName: "الاسم الأول",
          firstNamePh: "أحمد",
          lastName: "الاسم الثاني",
          lastNamePh: "محمد",
          identifier: "البريد الإلكتروني أو اسم المستخدم",
          password: "كلمة المرور",
          passwordPh: "4 أحرف على الأقل",
          age: "السن",
          weightKg: "الوزن (كجم)",
          heightCm: "الطول (سم)",
          nextStep: "التالي: مكان التمرين والأيام",
          step1Err: "كمّل الاسم والبريد/اسم المستخدم وكلمة مرور (4 أحرف على الأقل)",
          dupErr: "الحساب ده مسجّل قبل كده — اختار بريد تاني أو سجّل دخول",
          goal: "هدفك الأساسي",
          locationQ: "بتتمرن فين؟",
          gym: "في الجيم",
          gymShort: "الجيم",
          gymSub: "كل الأجهزة متاحة",
          home: "في البيت",
          homeShort: "البيت",
          homeSub: "أدواتك المتوفرة",
          equipTitle: "الأدوات المتاحة عندك",
          equipSub: "اختار اللي عندك",
          daysTitle: "الأيام المتاحة للتمرين",
          step2Err: "اختار يوم واحد على الأقل للتمرين",
          back: "رجوع",
          regSubmit: "حفظ البيانات والدخول",
          authFooter: "نسخة تجريبية: البيانات محفوظة محلياً لكل حساب على جهازك",
          apiBadge: "API تجريبي",
          navHome: "الرئيسية",
          navSchedule: "الجدول",
          navCalories: "السعرات",
          navExercises: "التمارين",
          navProfile: "حسابي",
          navSettings: "الإعدادات",
          islandTip: "اضغط على الـ Dynamic Island فوق لفتح كل الخيارات والتنقل بين الصفحات",
          greeting: "أهلاً يا بطل",
          daysPerWeek: (n) => `${n} أيام/أسبوع`,
          daysCount: (n) => n === 0 ? "0 أيام" : n === 1 ? "يوم واحد" : n === 2 ? "يومان" : `${n} أيام`,
          weightShort: "الوزن",
          heightShort: "الطول",
          kgUnit: "ك",
          cmUnit: "س",
          planTitle: "جدول تمرينك",
          planSubEmpty: "اضغط لإنشاء جدول مخصص لبياناتك وأيامك",
          planSubAi: "مُنشأ بالذكاء الاصطناعي التجريبي",
          planSubManual: "نظام اخترته بنفسك",
          createPlanBtn: "إنشاء جدول",
          editPlanBtn: "تعديل / إنشاء جدول جديد",
          homeCalTitle: "سعرات اليوم المسجلة",
          openCaloriesBtn: "صوّر وجبتك",
          todayWorkout: (day) => `تمرين اليوم — ${day}`,
          openWorkout: "فتح التمرين",
          todayProgress: "تقدّم اليوم",
          weekTitle: "خريطة أسبوعك",
          weekSub: "أيام التمرين والراحة",
          train: "تمرين",
          rest: "راحة",
          homeEquipTitle: "أدوات البيت المسجّلة",
          schedEmptyTitle: "لسه ما عملتش جدولك",
          schedEmptySub: "اختار يا إما الذكاء الاصطناعي يقترحهولك أو تختار النظام بنفسك",
          schedEmptyBtn: "إنشاء جدول الآن",
          badgeAi: "AI ذكي",
          badgeManual: "اختيار يدوي",
          changePlan: "تغيير الجدول",
          toggleJson: "عرض بيانات الـ API التجريبي (JSON)",
          restTag: "(راحة)",
          recoveryBadge: "استشفاء",
          restTitle: "راحة واستشفاء",
          restCardTitle: "يوم راحة واستشفاء عضلي",
          restCardSub: "اشرب مية كويس، نم 7–8 ساعات، وممكن تعمل إطالات خفيفة أو مشي 20 دقيقة.",
          exCount: (done, total) => `${done} / ${total} تمرين`,
          setsReps: (s, r) => `${s} مجموعات × ${r}`,
          restTime: (r) => `راحة ${r}`,
          exLibTitle: "مكتبة التمارين",
          onlyMyEquip: "المناسب ليا فقط",
          searchPh: "ابحث باسم التمرين أو العضلة...",
          noExMatch: "مفيش تمارين مطابقة للبحث أو الأدوات الحالية",
          bmiNote: (bmi, cat) => `مؤشر كتلة الجسم: ${bmi} (${cat})`,
          bmiUnder: "نحافة",
          bmiNormal: "وزن مثالي",
          bmiOver: "وزن زائد",
          bmiObese: "سمنة",
          saveChanges: "حفظ التعديلات",
          switchTitle: "تبديل الحساب / تسجيل الخروج",
          savedCount: (n) => `عدد الحسابات المحفوظة: ${n}`,
          logout: "خروج",
          setIdTitle: "الـ ID الخاص بك",
          setIdSub: "يتحفظ مع حسابك ويتبعت في طلبات الـ API التجريبي",
          setIdPh: "مثال: HRQ-2048",
          copy: "نسخ",
          copied: "تم نسخ الـ ID",
          saveId: "حفظ الـ ID",
          idSaved: "تم حفظ الـ ID بنجاح",
          idEmpty: "اكتب ID صحيح الأول",
          setLangTitle: "لغة التطبيق",
          setLangSub: "يتحول التطبيق كله بين العربية والإنجليزية",
          setThemeTitle: "المظهر (Dark / Light)",
          setThemeSub: "اختار الوضع المريح لعينك",
          setNavTitle: "شكل شريط التنقل",
          setNavSub: "اختار بين الشريط الكلاسيك الثابت أو شريط الدايناميك",
          setApiTitle: "مفتاح Gemini API (لتحليل الصور)",
          setApiSub: "يتحفظ محلياً على جهازك فقط لتفعيل التعرّف الحقيقي على الوجبات بالكاميرا",
          setGeminiModel: "نسخة Gemini المستخدمة (أو تجربة تلقائية)",
          saveApiKey: "حفظ المفتاح",
          clearApiKey: "مسح",
          apiKeySaved: "تم حفظ مفتاح الـ API بنجاح",
          apiKeyCleared: "تم مسح مفتاح الـ API",
          navClassic: "كلاسيك",
          navDynamic: "دايناميك",
          toastNavClassic: "تم تفعيل الشريط الكلاسيك",
          toastNavDynamic: "تم تفعيل شريط الدايناميك",
          gender: "النوع",
          male: "ذكر",
          female: "أنثى",
          goalCutShort: "تنشيف",
          goalCutSub: "عجز -450",
          goalBulkShort: "تضخيم",
          goalBulkSub: "فائض +350",
          goalFitShort: "تثبيت",
          goalFitSub: "لياقة وثبات",
          calPreviewTitle: "احتياجك اليومي التقريبي",
          calPreviewHint: "بيتحدث تلقائياً مع عدد أيام تمرينك في الخطوة الجاية (معادلة Mifflin-St Jeor).",
          waterShort: "الماء",
          literUnit: "لتر",
          editGoal: "تعديل الهدف",
          calRemaining: (n) => `متبقي ${n} kcal`,
          calOver: (n) => `زيادة ${n} kcal`,
          calBmr: "الحرق الأساسي",
          calTdee: "الثبات",
          calAdj: "فرق الهدف",
          calWater: "الماء يومياً",
          calFormulaNote: (days, factor) => `معادلة Mifflin-St Jeor • ${days} أيام تمرين/أسبوع (×${factor})`,
          homeCalMacroLine: (p, c, f) => `الهدف: بروتين ${p}g • كارب ${c}g • دهون ${f}g`,
          calNoteLine: (kcal, p, c, f) => `احتياجك: ${kcal} سعرة (بروتين ${p}g • كارب ${c}g • دهون ${f}g)`,
          builderTitle: "إنشاء جدول تمرين",
          builderAi: "اقتراح بالـ AI",
          builderManual: "أختار بنفسي",
          builderAiIntro: "الـ AI التجريبي هيبني جدولك حسب بياناتك:",
          builderManualIntro: "اختار نظام التمرين اللي يريحك:",
          builderLoading: "جاري التواصل مع الـ API وتجهيز جدولك...",
          builderGenerate: "توليد الجدول الآن",
          sumDays: (n, names) => `الأيام المتاحة: ${n} أيام (${names})`,
          sumLocGym: "المكان: الجيم (كل الأجهزة)",
          sumLocHome: (eq) => `المكان: البيت (${eq})`,
          sumStats: (a, w, h) => `البيانات: ${a} سنة • ${w} كجم • ${h} سم`,
          sumGoal: (g) => `الهدف: ${g}`,
          sumRec: (s) => `الترشيح المبدئي: ${s}`,
          aiReason: (split, days, goal, bmi, cat, locNote) =>
            `اخترنالك نظام ${split} لأنه الأنسب لعدد أيامك (${days} أيام) وهدفك (${goal}) مع مؤشر كتلة جسم ${bmi} (${cat}). ${locNote}`,
          aiLocGym: "تم اختيار تمارين الجيم الكاملة.",
          aiLocHome: (eq) => `تم تخصيص التمارين حسب أدوات البيت المتاحة (${eq}).`,
          bodyweight: "وزن الجسم",
          // Calories
          calTitle: "السعرات والتغذية",
          calSub: "احتياجك اليومي حسب هدفك مع محلل الوجبات بالكاميرا",
          sumKcal: "سعرات",
          sumProt: "بروتين",
          sumCarb: "كارب",
          sumFat: "دهون",
          sumFiber: "ألياف",
          scanMealTitle: "تحليل وجبة جديدة",
          scanDemoBadge: "تحليل تلقائي بالكاميرا",
          cameraEmpty: "صوّر الوجبة وهيتعرف عليها ويحسبها فوراً تلقائياً",
          takePhoto: "تصوير بالكاميرا",
          pickGallery: "من المعرض",
          autoScanHint: "بمجرد التقاط الصورة أو اختيارها هيتم التعرف على الوجبة وحساب السعرات والماكروز تلقائياً (أضف مفتاح Gemini API في الإعدادات لتحليل حقيقي بالذكاء الاصطناعي).",
          analyzeBtn: "تحليل وحساب السعرات",
          analyzing: "جاري تحليل الصورة وحساب الماكروز...",
          timingLbl: "أفضل توقيت:",
          fitLbl: "مناسبة لـ:",
          portionLbl: "نسبة الأكل المقترحة:",
          reminderLbl: "تذكير مهم:",
          mealLogTitle: "سجل الوجبات المصوّرة",
          clearLog: "مسح الكل",
          mealLogEmpty: "لسه ما سجلتش وجبات — صوّر أول وجبة وهتظهر هنا",
          deleteMeal: "حذف",
          mealDeleted: "تم حذف الوجبة من السجل",
          mealSaved: "تم تحليل الوجبة وحفظها في السجل",
          // AI Assistant
          aiFab: "مساعد AI",
          aiTitle: "مساعد حريقة الذكي",
          aiSub: "إجابات مخصصة لبياناتك وجدولك (تجريبي)",
          aiPh: "اسأل عن التمارين أو الأكل أو جدولك...",
          aiSend: "إرسال",
          aiWelcome: (name) => `أهلاً يا ${name}! أنا مساعدك الذكي في حريقة. اسألني أي حاجة عن تمرينك، جدولك، السعرات، أو بدائل التمارين في البيت.`,
          aiQuick: [
            "آكل إيه قبل التمرين؟",
            "كام جرام بروتين أحتاج؟",
            "إيه رأيك في جدولي؟",
            "نصيحة للتنشيف"
          ],
          // Toasts
          toastWelcome: (n) => `أهلاً يا ${n}! بياناتك اتحفظت بنجاح`,
          toastBack: (n) => `مرحباً بعودتك يا ${n}`,
          toastDemo: "تم الدخول بالحساب التجريبي",
          toastAvatar: "تم تحديث صورة البروفايل",
          toastProfSaved: "تم حفظ التعديلات (تقدر تعيد توليد الجدول للتحديث)",
          toastPlanDone: (s) => `تم إنشاء جدول ${s} بنجاح`,
          toastLang: "تم التحويل إلى العربية",
          toastThemeLight: "تم تفعيل الوضع الفاتح",
          toastThemeDark: "تم تفعيل الوضع الداكن",
          goals: {
            muscle: "تضخيم وبناء عضلات",
            fatloss: "تنشيف وخسارة وزن",
            fitness: "لياقة وتثبيت وزن"
          },
          goalsShort: {
            muscle: "تضخيم",
            fatloss: "تنشيف",
            fitness: "تثبيت"
          },
          restSec: { fatloss: "45 ثانية", fitness: "60 ثانية", muscle: "75–90 ثانية" }
        },
        en: {
          brand: "7are2a",
          docTitle: "7are2a — Your Personal Workout Plan",
          tagline: "Your coach: Workouts • Calories • AI Assistant",
          otherLang: "العربية",
          light: "Light",
          dark: "Dark",
          tabLogin: "Sign In",
          tabRegister: "Create Account",
          loginIdentifier: "Email or username",
          loginIdentifierPh: "e.g. ahmed@example.com",
          loginPassword: "Password",
          loginSubmit: "Sign In",
          demoLogin: "Quick Demo Login",
          savedAccounts: "Saved accounts on this device:",
          loginErr: "Invalid credentials or account not found",
          step1Label: "Step 1 of 2 — Personal Info",
          step2Label: "Step 2 of 2 — Location & Available Days",
          photoFallback: "Photo",
          photoTitle: "Profile Photo",
          photoSub: "Optional — you can change it later",
          photoPick: "Choose photo",
          firstName: "First Name",
          firstNamePh: "Ahmed",
          lastName: "Last Name",
          lastNamePh: "Mohamed",
          identifier: "Email or username",
          password: "Password",
          passwordPh: "At least 4 characters",
          age: "Age",
          weightKg: "Weight (kg)",
          heightCm: "Height (cm)",
          nextStep: "Next: Location & Days",
          step1Err: "Complete your name, email/username, and password (4+ chars)",
          dupErr: "Account already exists — pick another email or sign in",
          goal: "Primary Goal",
          locationQ: "Where do you train?",
          gym: "At the Gym",
          gymShort: "Gym",
          gymSub: "All equipment available",
          home: "At Home",
          homeShort: "Home",
          homeSub: "Your available gear",
          equipTitle: "Available Equipment",
          equipSub: "Select what you own",
          daysTitle: "Available Workout Days",
          step2Err: "Select at least 1 workout day",
          back: "Back",
          regSubmit: "Save & Enter App",
          authFooter: "Prototype: data is saved locally per account on this device",
          apiBadge: "Mock API",
          navHome: "Home",
          navSchedule: "Plan",
          navCalories: "Calories",
          navExercises: "Exercises",
          navProfile: "Profile",
          navSettings: "Settings",
          islandTip: "Tap the Dynamic Island above to expand all app options",
          greeting: "Welcome back",
          daysPerWeek: (n) => `${n} days/week`,
          daysCount: (n) => n === 1 ? "1 day" : `${n} days`,
          weightShort: "Weight",
          heightShort: "Height",
          kgUnit: "kg",
          cmUnit: "cm",
          planTitle: "Your Workout Plan",
          planSubEmpty: "Tap to create a plan tailored to your stats & days",
          planSubAi: "Generated by mock AI engine",
          planSubManual: "Custom split chosen by you",
          createPlanBtn: "Create Plan",
          editPlanBtn: "Change / Create New Plan",
          homeCalTitle: "Today's logged calories",
          openCaloriesBtn: "Scan Meal",
          todayWorkout: (day) => `Today's Workout — ${day}`,
          openWorkout: "Open Workout",
          todayProgress: "Today's progress",
          weekTitle: "Weekly Map",
          weekSub: "Training & rest days",
          train: "Train",
          rest: "Rest",
          homeEquipTitle: "Saved Home Equipment",
          schedEmptyTitle: "No workout plan yet",
          schedEmptySub: "Let AI suggest the best split or pick one yourself",
          schedEmptyBtn: "Create Plan Now",
          badgeAi: "Smart AI",
          badgeManual: "Manual",
          changePlan: "Change Plan",
          toggleJson: "View mock API payload (JSON)",
          restTag: "(Rest)",
          recoveryBadge: "Recovery",
          restTitle: "Rest & Recovery",
          restCardTitle: "Muscle Recovery Day",
          restCardSub: "Stay hydrated, get 7–8 hours of sleep, and try light stretching or a 20-min walk.",
          exCount: (done, total) => `${done} / ${total} exercises`,
          setsReps: (s, r) => `${s} sets × ${r}`,
          restTime: (r) => `Rest ${r}`,
          exLibTitle: "Exercise Library",
          onlyMyEquip: "Available to me",
          searchPh: "Search exercise or muscle...",
          noExMatch: "No exercises match your search or equipment",
          bmiNote: (bmi, cat) => `BMI: ${bmi} (${cat})`,
          bmiUnder: "Underweight",
          bmiNormal: "Normal",
          bmiOver: "Overweight",
          bmiObese: "Obese",
          saveChanges: "Save Changes",
          switchTitle: "Switch Account / Sign Out",
          savedCount: (n) => `Saved accounts: ${n}`,
          logout: "Sign Out",
          setIdTitle: "Your Personal ID",
          setIdSub: "Saved with your profile and sent in mock API payloads",
          setIdPh: "e.g. HRQ-2048",
          copy: "Copy",
          copied: "ID copied",
          saveId: "Save ID",
          idSaved: "ID saved successfully",
          idEmpty: "Enter a valid ID first",
          setLangTitle: "App Language",
          setLangSub: "Switch the entire app between Arabic and English",
          setThemeTitle: "Appearance (Dark / Light)",
          setThemeSub: "Pick the theme that suits you best",
          setNavTitle: "Navigation Bar Style",
          setNavSub: "Switch between Classic bottom bar and Dynamic Island",
          setApiTitle: "Gemini API Key (Vision)",
          setApiSub: "Stored locally on your device only for live meal photo recognition",
          setGeminiModel: "Gemini Model (or Auto Fallback)",
          saveApiKey: "Save Key",
          clearApiKey: "Clear",
          apiKeySaved: "API key saved successfully",
          apiKeyCleared: "API key cleared",
          navClassic: "Classic",
          navDynamic: "Dynamic",
          toastNavClassic: "Switched to Classic bar",
          toastNavDynamic: "Switched to Dynamic Island",
          gender: "Gender",
          male: "Male",
          female: "Female",
          goalCutShort: "Cutting",
          goalCutSub: "-450 kcal",
          goalBulkShort: "Bulking",
          goalBulkSub: "+350 kcal",
          goalFitShort: "Maintain",
          goalFitSub: "Maintenance",
          calPreviewTitle: "Estimated daily target",
          calPreviewHint: "Auto-adjusts with your workout days in step 2 (Mifflin-St Jeor).",
          waterShort: "Water",
          literUnit: "L",
          editGoal: "Edit Goal",
          calRemaining: (n) => `${n} kcal left`,
          calOver: (n) => `+${n} kcal over`,
          calBmr: "BMR",
          calTdee: "TDEE",
          calAdj: "Goal Diff",
          calWater: "Water",
          calFormulaNote: (days, factor) => `Mifflin-St Jeor • ${days} workout days/week (×${factor})`,
          homeCalMacroLine: (p, c, f) => `Target: P ${p}g • C ${c}g • F ${f}g`,
          calNoteLine: (kcal, p, c, f) => `Daily target: ${kcal} kcal (P ${p}g • C ${c}g • F ${f}g)`,
          builderTitle: "Create Workout Plan",
          builderAi: "AI Suggestion",
          builderManual: "Choose Myself",
          builderAiIntro: "Mock AI will build your plan from:",
          builderManualIntro: "Choose the training split you prefer:",
          builderLoading: "Calling mock API and building your plan...",
          builderGenerate: "Generate Plan Now",
          sumDays: (n, names) => `Available days: ${n} (${names})`,
          sumLocGym: "Location: Gym (all equipment)",
          sumLocHome: (eq) => `Location: Home (${eq})`,
          sumStats: (a, w, h) => `Stats: ${a} yrs • ${w} kg • ${h} cm`,
          sumGoal: (g) => `Goal: ${g}`,
          sumRec: (s) => `Top match: ${s}`,
          aiReason: (split, days, goal, bmi, cat, locNote) =>
            `Selected ${split} as the best match for ${days} days/week, goal (${goal}), and BMI ${bmi} (${cat}). ${locNote}`,
          aiLocGym: "Using full gym exercise selection.",
          aiLocHome: (eq) => `Filtered strictly for your home gear (${eq}).`,
          bodyweight: "Bodyweight",
          // Calories
          calTitle: "Calories & Nutrition",
          calSub: "Your daily goal targets, macros & meal scanner",
          sumKcal: "kcal",
          sumProt: "Protein",
          sumCarb: "Carbs",
          sumFat: "Fat",
          sumFiber: "Fiber",
          scanMealTitle: "Analyze New Meal",
          scanDemoBadge: "Auto Camera Scan",
          cameraEmpty: "Snap a meal photo for instant automatic detection & macros",
          takePhoto: "Open Camera",
          pickGallery: "From Gallery",
          autoScanHint: "Once you take or pick a photo, the meal is detected and calculated automatically (add a Gemini API key in Settings for live AI vision).",
          analyzeBtn: "Analyze & Calculate Macros",
          analyzing: "Analyzing image & calculating macros...",
          timingLbl: "Best timing:",
          fitLbl: "Best for:",
          portionLbl: "Suggested portion:",
          reminderLbl: "Reminder:",
          mealLogTitle: "Saved Meal History",
          clearLog: "Clear All",
          mealLogEmpty: "No meals logged yet — snap your first meal above",
          deleteMeal: "Delete",
          mealDeleted: "Meal removed from history",
          mealSaved: "Meal analyzed and saved to log",
          // AI Assistant
          aiFab: "AI Coach",
          aiTitle: "7are2a AI Coach",
          aiSub: "Personalized to your stats & plan (demo)",
          aiPh: "Ask about workouts, food, or your plan...",
          aiSend: "Send",
          aiWelcome: (name) => `Hey ${name}! I'm your 7are2a AI coach. Ask me anything about workouts, nutrition, calories, or home alternatives.`,
          aiQuick: [
            "What to eat pre-workout?",
            "How much protein do I need?",
            "Review my plan",
            "Cutting tips"
          ],
          // Toasts
          toastWelcome: (n) => `Welcome, ${n}! Your profile is saved`,
          toastBack: (n) => `Welcome back, ${n}`,
          toastDemo: "Signed in with demo account",
          toastAvatar: "Profile photo updated",
          toastProfSaved: "Changes saved (regenerate plan to refresh exercises)",
          toastPlanDone: (s) => `Generated ${s} plan`,
          toastLang: "Switched to English",
          toastThemeLight: "Light mode enabled",
          toastThemeDark: "Dark mode enabled",
          goals: {
            muscle: "Bulking & Muscle Gain",
            fatloss: "Cutting & Fat Loss",
            fitness: "Maintenance & Fitness"
          },
          goalsShort: {
            muscle: "Bulking",
            fatloss: "Cutting",
            fitness: "Maintain"
          },
          restSec: { fatloss: "45s", fitness: "60s", muscle: "75–90s" }
        }
      };

      const MEAL_PRESETS = [
        {
          id: "chicken_rice",
          arName: "صدور فراخ مشوية + أرز أبيض",
          enName: "Grilled Chicken & Rice",
          kcal: 540, protein: 46, carbs: 58, fat: 11, fiber: 3,
          arTiming: "بعد التمرين (أفضل اختيار للاستشفاء)",
          enTiming: "Post-Workout (ideal for recovery)",
          arFit: "ممتازة للتضخيم والتنشيف معاً",
          enFit: "Great for both Bulking & Cutting",
          arPortion: "للتنشيف: كل حوالي 70% من كمية الأرز وخلّي الفراخ كاملة. للتضخيم: الكمية كاملة ممتازة.",
          enPortion: "Cutting: eat ~70% of the rice and keep all chicken. Bulking: full portion is ideal.",
          arTip: "ضيف طبق سلطة خضراء و500مل مية عشان تعزز الشبع والألياف.",
          enTip: "Add a green salad and 500ml water for fiber and satiety."
        },
        {
          id: "oats_banana",
          arName: "شوفان بالموز وعسل وزبدة فول سوداني",
          enName: "Oats, Banana & Peanut Butter",
          kcal: 490, protein: 16, carbs: 68, fat: 17, fiber: 8,
          arTiming: "قبل التمرين بـ 60–90 دقيقة (طاقة عالية)",
          enTiming: "Pre-Workout 60–90 min before (energy boost)",
          arFit: "أنسب للتضخيم والطاقة",
          enFit: "Best for Bulking & Energy",
          arPortion: "للتنشيف: كل حوالي 60% من الوجبة وقلّل العسل وزبدة الفول السوداني لنصف ملعقة.",
          enPortion: "Cutting: eat ~60% of the bowl and cut honey/peanut butter in half.",
          arTip: "مناسبة جداً لو بتلعب يوم أرجل أو تمرين تقيل، وتقدر تضيف سكوب واي بروتين.",
          enTip: "Ideal before heavy leg days — add a scoop of whey protein if needed."
        },
        {
          id: "eggs_toast",
          arName: "3 بيضات مسلوقة + توست أسمر + خضار",
          enName: "3 Boiled Eggs, Whole Toast & Veggies",
          kcal: 360, protein: 24, carbs: 28, fat: 16, fiber: 5,
          arTiming: "فطار متوازن أو بعد التمرين الخفيف",
          enTiming: "Balanced Breakfast or light post-workout",
          arFit: "ممتازة للتنشيف",
          enFit: "Ideal for Cutting",
          arPortion: "للتنشيف: الكمية ممتازة 100%. للتضخيم: زوّد بيضة أو شريحة توست إضافية.",
          enPortion: "Cutting: 100% portion fits great. Bulking: add an extra egg or toast slice.",
          arTip: "الدهون الصحية في الصفار مهمة للهرمونات — حاول ما تلغيش كل الصفار.",
          enTip: "Healthy fats in egg yolks support hormone balance."
        },
        {
          id: "koshari_heavy",
          arName: "وجبة عالية الكارب (مكرونة / كشري / فاست فود)",
          enName: "High-Carb / Heavy Meal (Pasta / Burger)",
          kcal: 790, protein: 20, carbs: 108, fat: 28, fiber: 7,
          arTiming: "قبل تمرين طويل بـ 2–3 ساعات أو يوم راحة مفتوح",
          enTiming: "2–3 hrs pre-long workout or refeed day",
          arFit: "أقرب للتضخيم (عالية السعرات والكارب)",
          enFit: "Bulking leaning (high calories & carbs)",
          arPortion: "للتنشيف: اكتفي بـ 45% إلى 50% فقط من الوجبة وكمّل باقي يومك ببروتين صافي.",
          enPortion: "Cutting: eat only 45–50% of this meal and focus on lean protein later.",
          arTip: "خد بالك من الصوديوم والدهون — اشرب مية كتير وامشي 15 دقيقة بعد الأكل.",
          enTip: "Watch sodium and fat — drink extra water and walk 15 mins after eating."
        },
        {
          id: "tuna_salad",
          arName: "سلطة تونة + ذرة خفيفة + زيت زيتون",
          enName: "Tuna Salad with Light Corn & Olive Oil",
          kcal: 310, protein: 35, carbs: 14, fat: 12, fiber: 4,
          arTiming: "بعد التمرين أو وجبة عشاء خفيفة",
          enTiming: "Post-Workout or light dinner",
          arFit: "مثالية للتنشيف وحرق الدهون",
          enFit: "Perfect for Cutting & fat loss",
          arPortion: "للتنشيف: 100% ممتازة جداً. للتضخيم: ضيف بطاطس مسلوقة أو عيش أسمر (زوّد 40% كارب).",
          enPortion: "Cutting: eat 100%. Bulking: add boiled potatoes or brown bread (+40% carbs).",
          arTip: "غنية بالبروتين الصافي والأوميجا 3 وبتساعد على الشبع بدون سعرات عالية.",
          enTip: "Packed with lean protein & omega-3 for fullness with low calories."
        }
      ];

      const DAYS = [
        { key: "sat", ar: "السبت", arShort: "سبت", en: "Saturday", enShort: "Sat" },
        { key: "sun", ar: "الأحد", arShort: "أحد", en: "Sunday", enShort: "Sun" },
        { key: "mon", ar: "الاثنين", arShort: "اثنين", en: "Monday", enShort: "Mon" },
        { key: "tue", ar: "الثلاثاء", arShort: "ثلاث", en: "Tuesday", enShort: "Tue" },
        { key: "wed", ar: "الأربعاء", arShort: "أربع", en: "Wednesday", enShort: "Wed" },
        { key: "thu", ar: "الخميس", arShort: "خميس", en: "Thursday", enShort: "Thu" },
        { key: "fri", ar: "الجمعة", arShort: "جمعة", en: "Friday", enShort: "Fri" }
      ];

      const EQUIPMENT = [
        { key: "barbell", ar: "بار", en: "Barbell" },
        { key: "plates", ar: "أثقال / أقراص", en: "Weight Plates" },
        { key: "dumbbell", ar: "دمبل", en: "Dumbbells" },
        { key: "bench", ar: "كرسي بنش", en: "Bench" },
        { key: "band", ar: "حبل مقاومة", en: "Resistance Band" },
        { key: "pullup", ar: "عقلة", en: "Pull-up Bar" },
        { key: "mat", ar: "بساط تمرين", en: "Exercise Mat" },
        { key: "kettlebell", ar: "كيتل بيل", en: "Kettlebell" }
      ];

      const MUSCLES = [
        { key: "all", ar: "الكل", en: "All" },
        { key: "chest", ar: "صدر", en: "Chest" },
        { key: "back", ar: "ظهر", en: "Back" },
        { key: "shoulders", ar: "أكتاف", en: "Shoulders" },
        { key: "biceps", ar: "باي", en: "Biceps" },
        { key: "triceps", ar: "تراي", en: "Triceps" },
        { key: "legs", ar: "أرجل", en: "Legs" },
        { key: "core", ar: "بطن", en: "Core" }
      ];

      const SPLITS = [
        { id: "ppl", ar: "Push / Pull / Legs", en: "Push / Pull / Legs", arSub: "دفع • سحب • أرجل (مناسب لـ 3 أو 6 أيام)", enSub: "Push • Pull • Legs (best for 3 or 6 days)" },
        { id: "upper_lower", ar: "Upper / Lower", en: "Upper / Lower", arSub: "علوي • سفلي (ممتاز لـ 4 أيام)", enSub: "Upper • Lower (great for 4 days)" },
        { id: "arnold", ar: "Arnold Split", en: "Arnold Split", arSub: "صدر وظهر • كتف ودراع • أرجل", enSub: "Chest/Back • Shoulders/Arms • Legs" },
        { id: "bro", ar: "Bro Split", en: "Bro Split", arSub: "كل يوم عضلة منفصلة (4–5 أيام)", enSub: "One major muscle per day (4–5 days)" },
        { id: "ant_post", ar: "أمامي وخلفي", en: "Anterior / Posterior", arSub: "عضلات أمامية • عضلات خلفية", enSub: "Front chain • Back chain" },
        { id: "full_body", ar: "Full Body", en: "Full Body", arSub: "جسم كامل (مناسب لـ 2–3 أيام)", enSub: "Full body (ideal for 2–3 days)" }
      ];

      const EXERCISES = [
        { id: "c1", ar: "بنش برس بالبار", en: "Barbell Bench Press", muscle: "chest", chain: "front", req: ["gym", "barbell", "bench", "plates"] },
        { id: "c2", ar: "بنش برس عالي بالدمبل", en: "Incline Dumbbell Press", muscle: "chest", chain: "front", req: ["gym", "dumbbell", "bench"] },
        { id: "c3", ar: "تفتيح بالدمبل", en: "Dumbbell Flyes", muscle: "chest", chain: "front", req: ["gym", "dumbbell", "bench"] },
        { id: "c4", ar: "تجميع صدر بالكابل", en: "Cable Chest Fly", muscle: "chest", chain: "front", req: ["gym"] },
        { id: "c5", ar: "ضغط صدر بحبل المقاومة", en: "Band Chest Press", muscle: "chest", chain: "front", req: ["band"] },
        { id: "c6", ar: "ضغط صدر بالدمبل على الأرض", en: "Floor Dumbbell Press", muscle: "chest", chain: "front", req: ["dumbbell", "mat"] },
        { id: "c7", ar: "تمرين ضغط (Push-up)", en: "Push-ups", muscle: "chest", chain: "front", req: ["bodyweight"] },
        { id: "c8", ar: "ضغط مائل للأسفل", en: "Decline Push-ups", muscle: "chest", chain: "front", req: ["bodyweight"] },

        { id: "b1", ar: "سحب عالي أمامي", en: "Lat Pulldown", muscle: "back", chain: "back", req: ["gym"] },
        { id: "b2", ar: "تجديف بالبار", en: "Barbell Bent-Over Row", muscle: "back", chain: "back", req: ["gym", "barbell", "plates"] },
        { id: "b3", ar: "تجديف بيد واحدة بالدمبل", en: "Single-Arm Dumbbell Row", muscle: "back", chain: "back", req: ["gym", "dumbbell", "bench"] },
        { id: "b4", ar: "تجديف أرضي جالس", en: "Seated Cable Row", muscle: "back", chain: "back", req: ["gym"] },
        { id: "b5", ar: "عقلة واسعة", en: "Pull-ups", muscle: "back", chain: "back", req: ["gym", "pullup"] },
        { id: "b6", ar: "سحب ظهر بحبل المقاومة", en: "Band Seated Row", muscle: "back", chain: "back", req: ["band"] },
        { id: "b7", ar: "تجديف بالدمبل بدون بنش", en: "Bent-Over Dumbbell Row", muscle: "back", chain: "back", req: ["dumbbell"] },
        { id: "b8", ar: "تجديف بالكيتل بيل", en: "Kettlebell Row", muscle: "back", chain: "back", req: ["kettlebell"] },
        { id: "b9", ar: "تمرين سوبرمان للظهر", en: "Superman Hold", muscle: "back", chain: "back", req: ["bodyweight", "mat"] },

        { id: "s1", ar: "ضغط كتف بالدمبل", en: "Overhead Dumbbell Press", muscle: "shoulders", chain: "front", req: ["gym", "dumbbell"] },
        { id: "s2", ar: "رفرفة جانبي بالدمبل", en: "Dumbbell Lateral Raise", muscle: "shoulders", chain: "front", req: ["gym", "dumbbell"] },
        { id: "s3", ar: "ضغط كتف بالبار", en: "Barbell Overhead Press", muscle: "shoulders", chain: "front", req: ["gym", "barbell", "plates"] },
        { id: "s4", ar: "فيس بول بالكابل", en: "Cable Face Pull", muscle: "shoulders", chain: "back", req: ["gym"] },
        { id: "s5", ar: "رفرفة أمامي بحبل المقاومة", en: "Band Front Raise", muscle: "shoulders", chain: "front", req: ["band"] },
        { id: "s6", ar: "رفرفة جانبي بحبل المقاومة", en: "Band Lateral Raise", muscle: "shoulders", chain: "front", req: ["band"] },
        { id: "s7", ar: "رفرفة خلفي بالدمبل", en: "Rear Delt Fly", muscle: "shoulders", chain: "back", req: ["gym", "dumbbell"] },
        { id: "s8", ar: "ضغط بايك (Pike Push-up)", en: "Pike Push-up", muscle: "shoulders", chain: "front", req: ["bodyweight"] },

        { id: "bi1", ar: "كيرل باي بالبار", en: "Barbell Bicep Curl", muscle: "biceps", chain: "front", req: ["gym", "barbell", "plates"] },
        { id: "bi2", ar: "كيرل دمبل تبادل", en: "Alternating Dumbbell Curl", muscle: "biceps", chain: "front", req: ["gym", "dumbbell"] },
        { id: "bi3", ar: "هامر كيرل بالدمبل", en: "Hammer Curl", muscle: "biceps", chain: "front", req: ["gym", "dumbbell"] },
        { id: "bi4", ar: "كيرل باي بحبل المقاومة", en: "Band Bicep Curl", muscle: "biceps", chain: "front", req: ["band"] },
        { id: "bi5", ar: "عقلة بقبضة مقلوبة", en: "Chin-ups", muscle: "biceps", chain: "front", req: ["gym", "pullup"] },

        { id: "tr1", ar: "تراي بوش داون بالكابل", en: "Cable Tricep Pushdown", muscle: "triceps", chain: "back", req: ["gym"] },
        { id: "tr2", ar: "تراي خلف الرأس بالدمبل", en: "Overhead Dumbbell Extension", muscle: "triceps", chain: "back", req: ["gym", "dumbbell"] },
        { id: "tr3", ar: "سكال كراشر بالبار", en: "Skull Crushers", muscle: "triceps", chain: "back", req: ["gym", "barbell", "bench", "plates"] },
        { id: "tr4", ar: "تراي بحبل المقاومة", en: "Band Tricep Extension", muscle: "triceps", chain: "back", req: ["band"] },
        { id: "tr5", ar: "ديبس على الكرسي", en: "Bench Dips", muscle: "triceps", chain: "back", req: ["bench", "bodyweight"] },
        { id: "tr6", ar: "ضغط ماسي", en: "Diamond Push-up", muscle: "triceps", chain: "back", req: ["bodyweight"] },

        { id: "l1", ar: "سكوات بالبار", en: "Barbell Back Squat", muscle: "legs", chain: "front", req: ["gym", "barbell", "plates"] },
        { id: "l2", ar: "دفع أرجل (Leg Press)", en: "Leg Press", muscle: "legs", chain: "front", req: ["gym"] },
        { id: "l3", ar: "رفرفة أرجل أمامية", en: "Leg Extension", muscle: "legs", chain: "front", req: ["gym"] },
        { id: "l4", ar: "كومبرس أرجل خلفية", en: "Leg Curl", muscle: "legs", chain: "back", req: ["gym"] },
        { id: "l5", ar: "ديدليفت روماني بالبار", en: "Romanian Deadlift", muscle: "legs", chain: "back", req: ["gym", "barbell", "plates"] },
        { id: "l6", ar: "جوبلت سكوات بالدمبل", en: "Goblet Squat", muscle: "legs", chain: "front", req: ["gym", "dumbbell", "kettlebell"] },
        { id: "l7", ar: "لانجز بالدمبل", en: "Dumbbell Lunges", muscle: "legs", chain: "front", req: ["gym", "dumbbell"] },
        { id: "l8", ar: "ديدليفت روماني بالدمبل", en: "DB Romanian Deadlift", muscle: "legs", chain: "back", req: ["dumbbell"] },
        { id: "l9", ar: "سوينج بالكيتل بيل", en: "Kettlebell Swing", muscle: "legs", chain: "back", req: ["kettlebell"] },
        { id: "l10", ar: "سكوات بوزن الجسم", en: "Bodyweight Squat", muscle: "legs", chain: "front", req: ["bodyweight"] },
        { id: "l11", ar: "هيب بريدج للجلوتس", en: "Glute Bridge", muscle: "legs", chain: "back", req: ["bodyweight", "mat"] },
        { id: "l12", ar: "سمانة واقف", en: "Standing Calf Raise", muscle: "legs", chain: "back", req: ["gym", "bodyweight", "dumbbell"] },

        { id: "ab1", ar: "بلانك (Plank)", en: "Plank Hold", muscle: "core", chain: "front", req: ["bodyweight", "mat"] },
        { id: "ab2", ar: "كرانش بطن", en: "Ab Crunches", muscle: "core", chain: "front", req: ["bodyweight", "mat"] },
        { id: "ab3", ar: "رفع أرجل للبطن السفلية", en: "Leg Raises", muscle: "core", chain: "front", req: ["bodyweight", "mat"] },
        { id: "ab4", ar: "لف الجذع بالوزن", en: "Russian Twist", muscle: "core", chain: "front", req: ["dumbbell", "kettlebell", "plates", "bodyweight"] }
      ];

      const SUN_ICON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line></svg>';
      const MOON_ICON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';

      // ===== STATE =====
      let store = loadStore();
      let currentTab = "home";
      let islandOpen = false;
      let regStep = 1;
      let regAvatarDataUrl = "";
      let regGender = "male";
      let regGoal = "fatloss";
      let regLocation = "gym";
      let regEquipment = ["dumbbell", "band"];
      let regDays = ["sat", "mon", "wed"];
      let profGender = "male";
      let profLocation = "gym";
      let profEquipment = [];
      let profDays = [];
      let builderMode = "ai";
      let selectedManualSplit = "ppl";
      let selectedScheduleDayKey = "sat";
      let selectedMuscleKey = "all";
      let pendingMealPhoto = "";
      let toastTimer = null;
      let activeTypingTimers = [];

      function generateDefaultId() {
        return "HRQ-" + Math.floor(1000 + Math.random() * 9000);
      }

      function detectInitialTheme() {
        return document.documentElement.classList.contains("dark") ? "dark" : "light";
      }

      function loadStore() {
        try {
          let raw = localStorage.getItem(STORAGE_KEY);
          if (!raw) {
            for (const k of LEGACY_KEYS) {
              raw = localStorage.getItem(k);
              if (raw) break;
            }
          }
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && Array.isArray(parsed.users)) {
              return {
                users: parsed.users.map(u => ({
                  ...u,
                  gender: u.gender === "female" ? "female" : "male",
                  customId: u.customId || generateDefaultId(),
                  meals: Array.isArray(u.meals) ? u.meals : [],
                  chatHistory: Array.isArray(u.chatHistory) ? u.chatHistory : []
                })),
                currentUserId: parsed.currentUserId || null,
                settings: {
                  lang: parsed.settings?.lang === "en" ? "en" : "ar",
                  theme: (parsed.settings?.theme === "light" || parsed.settings?.theme === "dark")
                    ? parsed.settings.theme
                    : detectInitialTheme(),
                  navStyle: "classic",
                  apiKey: parsed.settings?.apiKey || "",
                  geminiModel: parsed.settings?.geminiModel || "auto",
                  seasonalEffects: parsed.settings?.seasonalEffects !== false
                }
              };
            }
          }
        } catch (err) { /* ignore */ }
        return { users: [], currentUserId: null, settings: { lang: "ar", theme: detectInitialTheme(), navStyle: "classic", apiKey: "", geminiModel: "auto", seasonalEffects: true } };
      }

      function saveStore() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
        } catch (err) { /* ignore */ }
      }

      function lang() { return store.settings.lang === "en" ? "en" : "ar"; }
      function t() { return I18N[lang()]; }
      function getCurrentUser() { return store.users.find(u => u.id === store.currentUserId) || null; }

      function getDayLabel(key, isShort) {
        const d = DAYS.find(x => x.key === key);
        if (!d) return key;
        return lang() === "en" ? (isShort ? d.enShort : d.en) : (isShort ? d.arShort : d.ar);
      }

      function getEquipLabel(key) {
        if (key === "gym") return t().gymShort;
        if (key === "bodyweight") return t().bodyweight;
        const e = EQUIPMENT.find(x => x.key === key);
        return e ? (lang() === "en" ? e.en : e.ar) : key;
      }

      function getMuscleLabel(key) {
        const m = MUSCLES.find(x => x.key === key);
        return m ? (lang() === "en" ? m.en : m.ar) : key;
      }

      function getSplitInfo(splitId) {
        const s = SPLITS.find(x => x.id === splitId) || SPLITS[0];
        return { id: s.id, name: lang() === "en" ? s.en : s.ar, sub: lang() === "en" ? s.enSub : s.arSub };
      }

      function getExerciseById(id) { return EXERCISES.find(x => x.id === id) || null; }
      function getExerciseDisplay(ex) {
        return lang() === "en" ? { title: ex.en, sub: ex.ar } : { title: ex.ar, sub: ex.en };
      }

      function calcBmi(weight, heightCm) {
        const h = Number(heightCm) / 100;
        if (!h || h <= 0) return null;
        return Number((Number(weight) / (h * h)).toFixed(1));
      }

      function bmiCategory(bmi) {
        if (!bmi) return "";
        if (bmi < 18.5) return t().bmiUnder;
        if (bmi < 25) return t().bmiNormal;
        if (bmi < 30) return t().bmiOver;
        return t().bmiObese;
      }

      function getActivityFactor(daysCount) {
        const n = Number(daysCount) || 0;
        if (n <= 0) return 1.2;
        if (n <= 2) return 1.375;
        if (n <= 4) return 1.55;
        if (n <= 6) return 1.725;
        return 1.9;
      }

      function calcNutritionTargets(profile) {
        const age = Math.max(12, Math.min(90, Number(profile?.age) || 23));
        const weight = Math.max(30, Math.min(250, Number(profile?.weight) || 75));
        const height = Math.max(120, Math.min(230, Number(profile?.height) || 175));
        const gender = profile?.gender === "female" ? "female" : "male";
        const goal = profile?.goal === "fatloss" || profile?.goal === "fitness" ? profile.goal : "muscle";
        const daysCount = Array.isArray(profile?.days) ? profile.days.length : 3;

        // Mifflin-St Jeor Equation
        const bmr = Math.round(10 * weight + 6.25 * height - 5 * age + (gender === "female" ? -161 : 5));
        const activityFactor = getActivityFactor(daysCount);
        const tdee = Math.round(bmr * activityFactor);

        const adjustment = goal === "fatloss" ? -450 : goal === "muscle" ? 350 : 0;
        const minSafe = gender === "female" ? 1200 : 1400;
        const kcal = Math.max(minSafe, Math.round((tdee + adjustment) / 10) * 10);

        const protPerKg = goal === "fatloss" ? 2.0 : goal === "muscle" ? 1.8 : 1.6;
        const protein = Math.round(weight * protPerKg);
        const fat = Math.round((kcal * 0.25) / 9);
        const carbs = Math.max(50, Math.round((kcal - protein * 4 - fat * 9) / 4));
        const water = Number((weight * 0.035).toFixed(1));

        return { bmr, tdee, activityFactor, adjustment, kcal, protein, carbs, fat, water };
      }

      function getTodayDateStr() {
        const d = new Date();
        return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      }

      function getTodayMeals(user) {
        const todayStr = getTodayDateStr();
        return (user && Array.isArray(user.meals) ? user.meals : []).filter(m => {
          const mDate = m.dateStr || (m.createdAt ? String(m.createdAt).slice(0, 10) : "");
          return mDate === todayStr;
        });
      }

      function getTodayKey() { return ["sun", "mon", "tue", "wed", "thu", "fri", "sat"][new Date().getDay()]; }

      function isExerciseAvailable(ex, user) {
        if (user.location === "gym") return ex.req.includes("gym") || ex.req.includes("bodyweight");
        const owned = Array.isArray(user.equipment) ? user.equipment : [];
        return ex.req.includes("bodyweight") || ex.req.some(r => owned.includes(r));
      }

      function getMatchedEquipmentText(ex, user) {
        if (user.location === "gym") return ex.req.includes("gym") ? t().gymShort : t().bodyweight;
        const owned = Array.isArray(user.equipment) ? user.equipment : [];
        const match = ex.req.find(r => owned.includes(r));
        if (match) return getEquipLabel(match);
        if (ex.req.includes("bodyweight")) return t().bodyweight;
        return getEquipLabel(ex.req.find(r => r !== "gym") || "gym");
      }

      function getInitials(user) {
        return ((user.firstName || "").trim().charAt(0) + (user.lastName || "").trim().charAt(0)) || "?";
      }

      function renderAvatarEl(container, user, fallbackText) {
        container.innerHTML = "";
        if (user && user.avatar) {
          const img = document.createElement("img");
          img.src = user.avatar;
          img.alt = t().photoTitle;
          img.className = "w-full h-full object-cover";
          container.appendChild(img);
        } else {
          const span = document.createElement("span");
          span.textContent = fallbackText || (user ? getInitials(user) : t().photoFallback);
          container.appendChild(span);
        }
      }

      function compressImageFile(file, maxSize, callback) {
        const reader = new FileReader();
        reader.onload = function (ev) {
          const img = new Image();
          img.onload = function () {
            let w = img.width, h = img.height;
            if (w > h) { if (w > maxSize) { h = Math.round(h * maxSize / w); w = maxSize; } }
            else { if (h > maxSize) { w = Math.round(w * maxSize / h); h = maxSize; } }
            const canvas = document.createElement("canvas");
            canvas.width = w; canvas.height = h;
            canvas.getContext("2d").drawImage(img, 0, 0, w, h);
            callback(canvas.toDataURL("image/jpeg", 0.72));
          };
          img.onerror = () => callback(ev.target.result);
          img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      }

      function showToast(msg) {
        const el = document.getElementById("toast");
        el.textContent = msg;
        el.classList.remove("hidden");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
      }

      // ===== CODE-TYPING COLOR-FADE ANIMATION (Preserves Arabic connected script!) =====
      function cancelTypingAnimations() {
        activeTypingTimers.forEach(item => {
          clearInterval(item.interval);
          clearTimeout(item.timeout);
          if (item.el && item.raw) {
            item.el.textContent = item.raw;
          }
        });
        activeTypingTimers = [];
      }

      function animateCodeTypingInSection(sectionEl) {
        cancelTypingAnimations();
        if (!sectionEl) return;
        const targets = sectionEl.querySelectorAll("h1, h2, h3");
        targets.forEach((el, elIdx) => {
          if (el.children.length > 0) return;
          const raw = (el.textContent || "").trim();
          if (!raw) return;

          const words = raw.split(/\s+/);
          el.textContent = "";
          const caret = document.createElement("span");
          caret.className = "code-caret";
          el.appendChild(caret);

          const tracker = { el, raw, interval: null, timeout: null };
          activeTypingTimers.push(tracker);

          let idx = 0;
          const delay = Math.min(elIdx * 70, 210);
          tracker.timeout = setTimeout(() => {
            tracker.interval = setInterval(() => {
              if (idx >= words.length) {
                clearInterval(tracker.interval);
                caret.remove();
                setTimeout(() => {
                  if (el.isConnected) el.textContent = raw;
                }, 760);
                return;
              }
              const span = document.createElement("span");
              span.className = "code-word";
              span.textContent = (idx > 0 ? " " : "") + words[idx];
              span.style.color = CODE_COLORS[(idx + elIdx) % CODE_COLORS.length];
              el.insertBefore(span, caret);
              requestAnimationFrame(() => {
                setTimeout(() => {
                  span.style.color = "var(--foreground)";
                }, 90);
              });
              idx++;
            }, Math.max(45, Math.min(110, Math.round(320 / Math.max(words.length, 1)))));
          }, delay);
        });
      }

      // ===== DYNAMIC ISLAND =====
      const dynamicIsland = document.getElementById("dynamicIsland");
      const islandBackdrop = document.getElementById("islandBackdrop");
      const islandExpandedPanel = document.getElementById("islandExpandedPanel");
      const islandChevron = document.getElementById("islandChevron");

      function setIslandOpen(open) {
        islandOpen = open;
        if (open) {
          dynamicIsland.classList.remove("island-collapsed");
          dynamicIsland.classList.add("island-expanded");
          islandExpandedPanel.classList.remove("hidden");
          islandBackdrop.classList.remove("hidden");
          islandChevron.style.transform = "rotate(180deg)";
        } else {
          dynamicIsland.classList.add("island-collapsed");
          dynamicIsland.classList.remove("island-expanded");
          islandExpandedPanel.classList.add("hidden");
          islandBackdrop.classList.add("hidden");
          islandChevron.style.transform = "rotate(0deg)";
        }
      }

      document.getElementById("islandTrigger").addEventListener("click", () => setIslandOpen(!islandOpen));
      islandBackdrop.addEventListener("click", () => setIslandOpen(false));

      function updateIslandHeader() {
        const user = getCurrentUser();
        if (!user) return;
        const pageTitle = getViewTitle(currentTab);
        renderAvatarEl(document.getElementById("islandAvatar"), user);
        document.getElementById("islandUserName").textContent = user.firstName + " " + user.lastName;
        document.getElementById("islandCurrentPage").textContent = pageTitle;
        renderAvatarEl(document.getElementById("classicAvatar"), user);
        document.getElementById("classicCurrentPage").textContent = pageTitle;
      }

      // ===== NAV STYLE (CLASSIC vs DYNAMIC) =====
      function applyNavStyleButtons() {
        const navStyle = store.settings.navStyle === "classic" ? "classic" : "dynamic";
        document.querySelectorAll(".nav-style-btn").forEach(btn => {
          const active = btn.dataset.navStyle === navStyle;
          if (active) {
            btn.classList.add("bg-[var(--primary)]", "text-[var(--primary-foreground)]", "border-[var(--primary)]");
            btn.classList.remove("bg-[var(--background)]", "text-[var(--foreground)]", "border-[var(--border)]");
          } else {
            btn.classList.remove("bg-[var(--primary)]", "text-[var(--primary-foreground)]", "border-[var(--primary)]");
            btn.classList.add("bg-[var(--background)]", "text-[var(--foreground)]", "border-[var(--border)]");
          }
        });
      }

      function applyNavStyle() {
        const isClassic = true;
        setIslandOpen(false);
        document.getElementById("dynamicIslandWrapper").classList.toggle("hidden", isClassic);
        document.getElementById("classicHeader").classList.toggle("hidden", !isClassic);
        document.getElementById("classicBottomNav").classList.toggle("hidden", !isClassic);
        document.getElementById("lblIslandTip").classList.toggle("hidden", isClassic);

        const mainEl = document.getElementById("mainContent");
        mainEl.classList.toggle("pb-28", isClassic);
        mainEl.classList.toggle("pb-16", !isClassic);

        const fab = document.getElementById("aiFabBtn");
        fab.classList.toggle("bottom-20", isClassic);
        fab.classList.toggle("bottom-5", !isClassic);

        applyNavStyleButtons();
        syncNavButtons(currentTab);
      }

      function setNavStyle(style) {
        store.settings.navStyle = "classic";
        saveStore();
        applyNavStyle();
        showToast(store.settings.navStyle === "classic" ? t().toastNavClassic : t().toastNavDynamic);
      }

      // ===== THEME & LANGUAGE =====
      function applyTheme() {
        const theme = store.settings.theme;
        document.documentElement.setAttribute("data-theme", theme);
        const isDark = theme === "dark";
        document.getElementById("authThemeIcon").innerHTML = isDark ? SUN_ICON : MOON_ICON;
        document.getElementById("authThemeLabel").textContent = isDark ? t().light : t().dark;

        document.querySelectorAll(".theme-btn").forEach(btn => {
          const active = btn.dataset.themeChoice === theme;
          if (active) {
            btn.classList.add("bg-[var(--primary)]", "text-[var(--primary-foreground)]", "border-[var(--primary)]");
            btn.classList.remove("bg-[var(--background)]", "text-[var(--foreground)]", "border-[var(--border)]");
          } else {
            btn.classList.remove("bg-[var(--primary)]", "text-[var(--primary-foreground)]", "border-[var(--primary)]");
            btn.classList.add("bg-[var(--background)]", "text-[var(--foreground)]", "border-[var(--border)]");
          }
        });
      }

      function populateGoalSelect(selectEl) {
        const val = selectEl.value || "fatloss";
        selectEl.innerHTML = "";
        ["fatloss", "muscle", "fitness"].forEach(k => {
          const opt = document.createElement("option");
          opt.value = k;
          opt.textContent = t().goals[k];
          selectEl.appendChild(opt);
        });
        selectEl.value = val;
      }

      function populateMealPresets() {
        // Removed dropdown options for instant automatic camera detection
      }

      function getViewTitle(tab) {
        const tx = t();
        return {
          home: tx.navHome,
          schedule: tx.navSchedule,
          calories: tx.navCalories,
          exercises: tx.navExercises,
          profile: tx.navProfile,
          settings: tx.navSettings
        }[tab] || tx.brand;
      }

      function applyLanguage() {
        const L = lang();
        const tx = t();
        document.documentElement.lang = L;
        document.documentElement.dir = L === "en" ? "ltr" : "rtl";
        document.title = tx.docTitle;

        document.getElementById("authLangBtn").textContent = tx.otherLang;
        document.getElementById("authBrandName").textContent = tx.brand;
        document.getElementById("authBrandTagline").textContent = tx.tagline;
        document.getElementById("islandBrandName").textContent = tx.brand;
        document.getElementById("classicBrandName").textContent = tx.brand;
        document.getElementById("tabLoginBtn").textContent = tx.tabLogin;
        document.getElementById("tabRegisterBtn").textContent = tx.tabRegister;
        document.getElementById("lblLoginIdentifier").textContent = tx.loginIdentifier;
        document.getElementById("loginIdentifier").placeholder = tx.loginIdentifierPh;
        document.getElementById("lblLoginPassword").textContent = tx.loginPassword;
        document.getElementById("btnLoginSubmit").textContent = tx.loginSubmit;
        document.getElementById("demoQuickLoginBtn").textContent = tx.demoLogin;
        document.getElementById("lblSavedAccounts").textContent = tx.savedAccounts;

        document.getElementById("registerStepLabel").textContent = regStep === 1 ? tx.step1Label : tx.step2Label;
        document.getElementById("lblRegPhotoTitle").textContent = tx.photoTitle;
        document.getElementById("lblRegPhotoSub").textContent = tx.photoSub;
        document.getElementById("lblRegPhotoPick").textContent = tx.photoPick;
        if (!regAvatarDataUrl) renderAvatarEl(document.getElementById("regAvatarPreview"), null, tx.photoFallback);
        document.getElementById("lblRegFirstName").textContent = tx.firstName;
        document.getElementById("regFirstName").placeholder = tx.firstNamePh;
        document.getElementById("lblRegLastName").textContent = tx.lastName;
        document.getElementById("regLastName").placeholder = tx.lastNamePh;
        document.getElementById("lblRegIdentifier").textContent = tx.identifier;
        document.getElementById("regIdentifier").placeholder = tx.loginIdentifierPh;
        document.getElementById("lblRegPassword").textContent = tx.password;
        document.getElementById("regPassword").placeholder = tx.passwordPh;
        document.getElementById("lblRegAge").textContent = tx.age;
        document.getElementById("lblRegWeight").textContent = tx.weightKg;
        document.getElementById("lblRegHeight").textContent = tx.heightCm;
        document.getElementById("lblRegGender").textContent = tx.gender;
        document.getElementById("regGenderMaleBtn").textContent = tx.male;
        document.getElementById("regGenderFemaleBtn").textContent = tx.female;
        document.getElementById("lblRegGoal").textContent = tx.goal;
        document.getElementById("regGoalCutTitle").textContent = tx.goalCutShort;
        document.getElementById("regGoalCutSub").textContent = tx.goalCutSub;
        document.getElementById("regGoalBulkTitle").textContent = tx.goalBulkShort;
        document.getElementById("regGoalBulkSub").textContent = tx.goalBulkSub;
        document.getElementById("regGoalFitTitle").textContent = tx.goalFitShort;
        document.getElementById("regGoalFitSub").textContent = tx.goalFitSub;
        document.getElementById("lblRegCalPreviewTitle").textContent = tx.calPreviewTitle;
        document.getElementById("lblRegPrevProt").textContent = tx.sumProt;
        document.getElementById("lblRegPrevCarb").textContent = tx.sumCarb;
        document.getElementById("lblRegPrevFat").textContent = tx.sumFat;
        document.getElementById("lblRegPrevWater").textContent = tx.waterShort;
        document.getElementById("lblRegCalPreviewHint").textContent = tx.calPreviewHint;
        document.getElementById("regNextBtn").textContent = tx.nextStep;
        document.getElementById("lblRegLocation").textContent = tx.locationQ;
        document.getElementById("regLocGymTitle").textContent = tx.gym;
        document.getElementById("regLocGymSub").textContent = tx.gymSub;
        document.getElementById("regLocHomeTitle").textContent = tx.home;
        document.getElementById("regLocHomeSub").textContent = tx.homeSub;
        document.getElementById("lblRegEquipTitle").textContent = tx.equipTitle;
        document.getElementById("lblRegEquipSub").textContent = tx.equipSub;
        document.getElementById("lblRegDays").textContent = tx.daysTitle;
        document.getElementById("regBackBtn").textContent = tx.back;
        document.getElementById("btnRegSubmit").textContent = tx.regSubmit;
        document.getElementById("authFooterNote").textContent = tx.authFooter;

        // Island & Classic nav labels
        document.getElementById("navLblHome").textContent = tx.navHome;
        document.getElementById("navLblSchedule").textContent = tx.navSchedule;
        document.getElementById("navLblCalories").textContent = tx.navCalories;
        document.getElementById("navLblExercises").textContent = tx.navExercises;
        document.getElementById("navLblProfile").textContent = tx.navProfile;
        document.getElementById("navLblSettings").textContent = tx.navSettings;
        document.getElementById("classicNavLblHome").textContent = tx.navHome;
        document.getElementById("classicNavLblSchedule").textContent = tx.navSchedule;
        document.getElementById("classicNavLblCalories").textContent = tx.navCalories;
        document.getElementById("classicNavLblExercises").textContent = tx.navExercises;
        document.getElementById("classicNavLblProfile").textContent = tx.navProfile;
        document.getElementById("classicNavLblSettings").textContent = tx.navSettings;
        document.getElementById("headerApiBadge").textContent = tx.apiBadge;
        document.getElementById("islandLogoutLbl").textContent = tx.logout;
        document.getElementById("classicLogoutLbl").textContent = tx.logout;
        document.getElementById("lblIslandTip").textContent = tx.islandTip;

        // Home
        document.getElementById("lblHomeGreeting").textContent = tx.greeting;
        document.getElementById("lblHomeAge").textContent = tx.age;
        document.getElementById("lblHomeWeight").textContent = tx.weightShort;
        document.getElementById("lblHomeHeight").textContent = tx.heightShort;
        document.getElementById("lblHomePlanTitle").textContent = tx.planTitle;
        document.getElementById("lblHomeCalTitle").textContent = tx.homeCalTitle;
        document.getElementById("homeOpenCaloriesBtn").textContent = tx.openCaloriesBtn;
        document.getElementById("goToScheduleBtn").textContent = tx.openWorkout;
        document.getElementById("lblHomeTodayProgress").textContent = tx.todayProgress;
        document.getElementById("lblHomeWeekTitle").textContent = tx.weekTitle;
        document.getElementById("lblHomeWeekSub").textContent = tx.weekSub;
        document.getElementById("lblHomeEquipTitle").textContent = tx.homeEquipTitle;

        // Schedule
        document.getElementById("lblSchedEmptyTitle").textContent = tx.schedEmptyTitle;
        document.getElementById("lblSchedEmptySub").textContent = tx.schedEmptySub;
        document.getElementById("scheduleEmptyCreateBtn").textContent = tx.schedEmptyBtn;
        document.getElementById("regenerateScheduleBtn").textContent = tx.changePlan;
        document.getElementById("toggleApiJsonBtn").textContent = tx.toggleJson;

        // Calories
        document.getElementById("lblCalTitle").textContent = tx.calTitle;
        document.getElementById("lblCalSub").textContent = tx.calSub;
        document.getElementById("calEditGoalBtn").textContent = tx.editGoal;
        document.getElementById("lblSumProt").textContent = tx.sumProt;
        document.getElementById("lblSumCarb").textContent = tx.sumCarb;
        document.getElementById("lblSumFat").textContent = tx.sumFat;
        document.getElementById("lblCalBmr").textContent = tx.calBmr;
        document.getElementById("lblCalTdee").textContent = tx.calTdee;
        document.getElementById("lblCalAdj").textContent = tx.calAdj;
        document.getElementById("lblCalWater").textContent = tx.calWater;
        document.getElementById("lblScanMealTitle").textContent = tx.scanMealTitle;
        document.getElementById("lblScanDemoBadge").textContent = tx.scanDemoBadge;
        document.getElementById("lblCameraEmptyText").textContent = tx.cameraEmpty;
        document.getElementById("lblTakePhotoBtn").textContent = tx.takePhoto;
        document.getElementById("lblPickGalleryBtn").textContent = tx.pickGallery;
        const autoHint = document.getElementById("lblAutoScanHint");
        if (autoHint) autoHint.textContent = tx.autoScanHint;
        document.getElementById("lblMealAnalyzing").textContent = tx.analyzing;
        document.getElementById("lblMealLogTitle").textContent = tx.mealLogTitle;
        document.getElementById("clearMealLogBtn").textContent = tx.clearLog;
        document.getElementById("mealLogEmpty").textContent = tx.mealLogEmpty;

        // Exercises
        document.getElementById("lblExLibTitle").textContent = tx.exLibTitle;
        document.getElementById("lblOnlyMyEquip").textContent = tx.onlyMyEquip;
        document.getElementById("exerciseSearchInput").placeholder = tx.searchPh;

        // Profile
        document.getElementById("lblProfFirstName").textContent = tx.firstName;
        document.getElementById("lblProfLastName").textContent = tx.lastName;
        document.getElementById("lblProfAge").textContent = tx.age;
        document.getElementById("lblProfWeight").textContent = tx.weightKg;
        document.getElementById("lblProfHeight").textContent = tx.heightCm;
        document.getElementById("lblProfGender").textContent = tx.gender;
        document.getElementById("profGenderMaleBtn").textContent = tx.male;
        document.getElementById("profGenderFemaleBtn").textContent = tx.female;
        document.getElementById("lblProfGoal").textContent = tx.goal;
        populateGoalSelect(document.getElementById("profGoal"));
        document.getElementById("lblProfLocation").textContent = tx.locationQ;
        document.getElementById("profLocGymBtn").textContent = tx.gym;
        document.getElementById("profLocHomeBtn").textContent = tx.home;
        document.getElementById("lblProfEquip").textContent = tx.equipTitle;
        document.getElementById("lblProfDays").textContent = tx.daysTitle;
        document.getElementById("btnProfSave").textContent = tx.saveChanges;
        document.getElementById("lblProfSwitchTitle").textContent = tx.switchTitle;
        document.getElementById("profileLogoutBtn").textContent = tx.logout;

        // Settings
        document.getElementById("lblSetIdTitle").textContent = tx.setIdTitle;
        document.getElementById("lblSetIdSub").textContent = tx.setIdSub;
        document.getElementById("settingsCustomIdInput").placeholder = tx.setIdPh;
        document.getElementById("copyIdBtn").textContent = tx.copy;
        document.getElementById("saveIdBtn").textContent = tx.saveId;
        document.getElementById("lblSetLangTitle").textContent = tx.setLangTitle;
        document.getElementById("lblSetLangSub").textContent = tx.setLangSub;
        document.getElementById("lblSetThemeTitle").textContent = tx.setThemeTitle;
        document.getElementById("lblSetThemeSub").textContent = tx.setThemeSub;
        document.getElementById("themeLightBtn").innerHTML = SUN_ICON + `<span>${tx.light}</span>`;
        document.getElementById("themeDarkBtn").innerHTML = MOON_ICON + `<span>${tx.dark}</span>`;
        document.getElementById("lblSetNavTitle").textContent = tx.setNavTitle;
        document.getElementById("lblSetNavSub").textContent = tx.setNavSub;
        document.getElementById("lblNavStyleClassic").textContent = tx.navClassic;
        document.getElementById("lblNavStyleDynamic").textContent = tx.navDynamic;
        document.getElementById("lblSetApiTitle").textContent = tx.setApiTitle;
        document.getElementById("lblSetApiSub").textContent = tx.setApiSub;
        const lblModel = document.getElementById("lblSetGeminiModel");
        if (lblModel) lblModel.textContent = tx.setGeminiModel;
        document.getElementById("saveApiKeyBtn").textContent = tx.saveApiKey;
        document.getElementById("clearApiKeyBtn").textContent = tx.clearApiKey;

        document.querySelectorAll(".lang-btn").forEach(btn => {
          const active = btn.dataset.lang === L;
          if (active) {
            btn.classList.add("bg-[var(--primary)]", "text-[var(--primary-foreground)]", "border-[var(--primary)]");
            btn.classList.remove("bg-[var(--background)]", "text-[var(--foreground)]", "border-[var(--border)]");
          } else {
            btn.classList.remove("bg-[var(--primary)]", "text-[var(--primary-foreground)]", "border-[var(--primary)]");
            btn.classList.add("bg-[var(--background)]", "text-[var(--foreground)]", "border-[var(--border)]");
          }
        });

        // AI Assistant & Builder
        document.getElementById("aiFabLabel").textContent = tx.aiFab;
        document.getElementById("aiModalTitle").textContent = tx.aiTitle;
        document.getElementById("aiModalSub").textContent = tx.aiSub;
        document.getElementById("aiChatInput").placeholder = tx.aiPh;
        document.getElementById("aiSendBtn").textContent = tx.aiSend;
        renderAiQuickChips();

        document.getElementById("builderTitle").textContent = tx.builderTitle;
        document.getElementById("builderModeAiBtn").textContent = tx.builderAi;
        document.getElementById("builderModeManualBtn").textContent = tx.builderManual;
        document.getElementById("lblBuilderAiTitle").textContent = tx.builderAiIntro;
        document.getElementById("lblBuilderManualTitle").textContent = tx.builderManualIntro;
        document.getElementById("lblBuilderLoading").textContent = tx.builderLoading;
        document.getElementById("generateScheduleBtn").textContent = tx.builderGenerate;

        applyTheme();
        applyNavStyle();
        renderRegGoalAndGenderControls();
        renderRegStep2Controls();
        renderSavedAccounts();

        const user = getCurrentUser();
        if (user) {
          updateIslandHeader();
          if (currentTab === "home") renderHome();
          if (currentTab === "schedule") renderSchedule();
          if (currentTab === "calories") renderCalories();
          if (currentTab === "exercises") renderExercisesLibrary();
          if (currentTab === "profile") renderProfile();
          if (currentTab === "settings") renderSettings();
        }
      }

      function setLanguage(newLang) {
        store.settings.lang = newLang === "en" ? "en" : "ar";
        saveStore();
        applyLanguage();
        showToast(t().toastLang);
      }

      function setTheme(newTheme) {
        store.settings.theme = newTheme === "light" ? "light" : "dark";
        saveStore();
        applyTheme();
        showToast(newTheme === "light" ? t().toastThemeLight : t().toastThemeDark);
      }

      // ===== EXERCISE PICKER & MOCK API =====
      function pickExercises(user, filterFn, limit) {
        const available = EXERCISES.filter(ex => isExerciseAvailable(ex, user) && filterFn(ex));
        const hasGear = user.location === "gym" || (user.equipment && user.equipment.length > 0);
        const sorted = available.slice().sort((a, b) => {
          if (!hasGear) return 0;
          const aBw = a.req.length === 1 && a.req[0] === "bodyweight";
          const bBw = b.req.length === 1 && b.req[0] === "bodyweight";
          return (aBw === bBw) ? 0 : (aBw ? 1 : -1);
        });
        const out = [];
        const seen = new Set();
        for (const item of sorted) {
          if (!seen.has(item.id)) { seen.add(item.id); out.push(item); }
          if (out.length >= limit) break;
        }
        return out;
      }

      function getVolumeByGoal(goal) {
        if (goal === "fatloss") return { sets: 3, reps: "12–15" };
        if (goal === "fitness") return { sets: 3, reps: "10–12" };
        return { sets: 4, reps: "8–12" };
      }

      const SPLIT_DAY_TEMPLATES = {
        ppl: [
          { ar: "Push — دفع (صدر / كتف / تراي)", en: "Push (Chest / Shoulders / Triceps)", pick: u => [...pickExercises(u, e => e.muscle === "chest", 3), ...pickExercises(u, e => e.muscle === "shoulders" && e.chain === "front", 2), ...pickExercises(u, e => e.muscle === "triceps", 1)] },
          { ar: "Pull — سحب (ظهر / كتف خلفي / باي)", en: "Pull (Back / Rear Delt / Biceps)", pick: u => [...pickExercises(u, e => e.muscle === "back", 3), ...pickExercises(u, e => e.muscle === "shoulders" && e.chain === "back", 1), ...pickExercises(u, e => e.muscle === "biceps", 2)] },
          { ar: "Legs — أرجل وبطن", en: "Legs & Core", pick: u => [...pickExercises(u, e => e.muscle === "legs", 4), ...pickExercises(u, e => e.muscle === "core", 2)] }
        ],
        upper_lower: [
          { ar: "Upper A — علوي (صدر وظهر)", en: "Upper A (Chest & Back)", pick: u => [...pickExercises(u, e => e.muscle === "chest", 2), ...pickExercises(u, e => e.muscle === "back", 2), ...pickExercises(u, e => e.muscle === "shoulders", 1), ...pickExercises(u, e => e.muscle === "triceps", 1)] },
          { ar: "Lower A — سفلي (أمامي وبطن)", en: "Lower A (Quads & Core)", pick: u => [...pickExercises(u, e => e.muscle === "legs" && e.chain === "front", 3), ...pickExercises(u, e => e.muscle === "legs" && e.chain === "back", 1), ...pickExercises(u, e => e.muscle === "core", 2)] },
          { ar: "Upper B — علوي (كتف وذراع)", en: "Upper B (Shoulders & Arms)", pick: u => [...pickExercises(u, e => e.muscle === "back", 2), ...pickExercises(u, e => e.muscle === "chest", 2), ...pickExercises(u, e => e.muscle === "biceps", 1), ...pickExercises(u, e => e.muscle === "triceps", 1)] },
          { ar: "Lower B — سفلي (خلفي وبطن)", en: "Lower B (Posterior & Core)", pick: u => [...pickExercises(u, e => e.muscle === "legs" && e.chain === "back", 3), ...pickExercises(u, e => e.muscle === "legs" && e.chain === "front", 1), ...pickExercises(u, e => e.muscle === "core", 2)] }
        ],
        arnold: [
          { ar: "صدر وظهر (Arnold)", en: "Chest & Back (Arnold)", pick: u => [...pickExercises(u, e => e.muscle === "chest", 3), ...pickExercises(u, e => e.muscle === "back", 3)] },
          { ar: "أكتاف وذراع (باي + تراي)", en: "Shoulders & Arms", pick: u => [...pickExercises(u, e => e.muscle === "shoulders", 2), ...pickExercises(u, e => e.muscle === "biceps", 2), ...pickExercises(u, e => e.muscle === "triceps", 2)] },
          { ar: "أرجل وبطن", en: "Legs & Core", pick: u => [...pickExercises(u, e => e.muscle === "legs", 4), ...pickExercises(u, e => e.muscle === "core", 2)] }
        ],
        bro: [
          { ar: "يوم الصدر والبطن", en: "Chest & Core Day", pick: u => [...pickExercises(u, e => e.muscle === "chest", 4), ...pickExercises(u, e => e.muscle === "core", 2)] },
          { ar: "يوم الظهر", en: "Back Day", pick: u => pickExercises(u, e => e.muscle === "back", 5) },
          { ar: "يوم الأكتاف", en: "Shoulders Day", pick: u => pickExercises(u, e => e.muscle === "shoulders", 4) },
          { ar: "يوم الذراع (باي + تراي)", en: "Arms Day (Bi + Tri)", pick: u => [...pickExercises(u, e => e.muscle === "biceps", 3), ...pickExercises(u, e => e.muscle === "triceps", 3)] },
          { ar: "يوم الأرجل والبطن", en: "Legs & Core Day", pick: u => [...pickExercises(u, e => e.muscle === "legs", 4), ...pickExercises(u, e => e.muscle === "core", 2)] }
        ],
        ant_post: [
          { ar: "أمامي (صدر / أمامية / باي / بطن)", en: "Anterior (Chest / Quads / Biceps / Core)", pick: u => [...pickExercises(u, e => e.muscle === "chest", 2), ...pickExercises(u, e => e.muscle === "legs" && e.chain === "front", 2), ...pickExercises(u, e => e.muscle === "biceps", 1), ...pickExercises(u, e => e.muscle === "core", 1)] },
          { ar: "خلفي (ظهر / خلفية / كتف خلفي / تراي)", en: "Posterior (Back / Hamstrings / Rear Delt / Triceps)", pick: u => [...pickExercises(u, e => e.muscle === "back", 2), ...pickExercises(u, e => e.muscle === "legs" && e.chain === "back", 2), ...pickExercises(u, e => e.muscle === "shoulders" && e.chain === "back", 1), ...pickExercises(u, e => e.muscle === "triceps", 1)] }
        ],
        full_body: [
          { ar: "Full Body A — جسم كامل", en: "Full Body A", pick: u => [...pickExercises(u, e => e.muscle === "legs", 2), ...pickExercises(u, e => e.muscle === "chest", 1), ...pickExercises(u, e => e.muscle === "back", 1), ...pickExercises(u, e => e.muscle === "shoulders", 1), ...pickExercises(u, e => e.muscle === "core", 1)] },
          { ar: "Full Body B — جسم كامل", en: "Full Body B", pick: u => [...pickExercises(u, e => e.muscle === "legs" && e.chain === "back", 1), ...pickExercises(u, e => e.muscle === "back", 2), ...pickExercises(u, e => e.muscle === "chest", 1), ...pickExercises(u, e => e.muscle === "biceps", 1), ...pickExercises(u, e => e.muscle === "triceps", 1)] }
        ]
      };

      const mockApi = {
        recommendSplitId(user) {
          const d = (user.days || []).length;
          if (d <= 2) return "full_body";
          if (d === 3) return "ppl";
          if (d === 4) return "upper_lower";
          if (d === 5) return user.goal === "muscle" ? "bro" : "ppl";
          return user.goal === "muscle" ? "arnold" : "ppl";
        },

        generateSchedule(user, mode, manualSplitId) {
          return new Promise((resolve) => {
            setTimeout(() => {
              const splitId = mode === "ai" ? this.recommendSplitId(user) : manualSplitId;
              const templates = SPLIT_DAY_TEMPLATES[splitId] || SPLIT_DAY_TEMPLATES.ppl;
              const vol = getVolumeByGoal(user.goal);
              const ordered = DAYS.map(d => d.key).filter(k => (user.days || []).includes(k));
              const activeDays = ordered.length ? ordered : ["sat", "mon", "wed"];

              const planDays = {};
              let idx = 0;
              DAYS.forEach(d => {
                if (activeDays.includes(d.key)) {
                  const tpl = templates[idx % templates.length];
                  const seen = new Set();
                  const items = [];
                  for (const ex of tpl.pick(user)) {
                    if (!seen.has(ex.id)) {
                      seen.add(ex.id);
                      items.push({ id: ex.id, sets: vol.sets, reps: vol.reps, done: false });
                    }
                  }
                  planDays[d.key] = { isRest: false, templateIndex: idx % templates.length, exercises: items };
                  idx++;
                } else {
                  planDays[d.key] = { isRest: true, templateIndex: -1, exercises: [] };
                }
              });

              resolve({
                apiVersion: "mock-v3.0",
                endpoint: "POST /api/schedule/generate",
                generatedAt: new Date().toISOString(),
                mode,
                splitId,
                goalAtGeneration: user.goal,
                requestPayload: {
                  userId: user.customId,
                  age: user.age,
                  weightKg: user.weight,
                  heightCm: user.height,
                  goal: user.goal,
                  location: user.location,
                  equipment: user.location === "home" ? user.equipment : "all_gym_equipment",
                  availableDays: activeDays
                },
                days: planDays
              });
            }, 650);
          });
        },

        askAiCoach(user, question) {
          return new Promise((resolve) => {
            setTimeout(() => {
              const q = question.toLowerCase();
              const isEn = lang() === "en";
              const weight = Number(user.weight) || 75;
              const targets = calcNutritionTargets(user);
              const bmi = calcBmi(user.weight, user.height);
              const todayKcal = getTodayMeals(user).reduce((s, m) => s + (m.kcal || 0), 0);
              const remKcal = targets.kcal - todayKcal;
              const splitName = user.schedule ? getSplitInfo(user.schedule.splitId).name : (isEn ? "none yet" : "لسه ما اتعملش");

              let reply = "";
              if (q.includes("قبل") || q.includes("pre") || q.includes("أكل") || q.includes("eat")) {
                reply = isEn
                  ? `Before training (60–90 min prior), focus on fast-to-moderate carbs + moderate protein, low fat: e.g., oats with banana, or toast with honey and eggs. After training, grab 30–40g lean protein + carbs like grilled chicken & rice.`
                  : `قبل التمرين بـ 60–90 دقيقة ركّز على كارب سريع/متوسط مع بروتين خفيف ودهون قليلة (زي شوفان بالموز أو توست بعسل وبيض). وبعد التمرين خد 30–40جم بروتين صافي + كارب (زي فراخ مشوية وأرز).`;
              } else if (q.includes("بروتين") || q.includes("protein")) {
                reply = isEn
                  ? `For your goal (${t().goalsShort[user.goal]}) at ${weight} kg, your target is ${targets.protein}g protein/day (out of ${targets.kcal} kcal, with ${targets.carbs}g carbs & ${targets.fat}g fat).`
                  : `حسب هدفك (${t().goalsShort[user.goal]}) ووزنك (${weight} كجم)، احتياجك اليومي هو ${targets.protein} جم بروتين (من إجمالي ${targets.kcal} سعرة، ومعاها ${targets.carbs} جم كارب و${targets.fat} جم دهون).`;
              } else if (q.includes("جدول") || q.includes("plan") || q.includes("review")) {
                reply = isEn
                  ? `Current plan: ${splitName} (${user.days.length} days/week, ${user.location}). Today: ${todayKcal} / ${targets.kcal} kcal (${remKcal >= 0 ? remKcal + " left" : Math.abs(remKcal) + " over"}). Consistency + progressive overload beat any "magic" routine!`
                  : `جدولك الحالي: ${splitName} (${user.days.length} أيام/أسبوع، ${user.location === "gym" ? "الجيم" : "البيت"}). النهاردة سجلت ${todayKcal} من ${targets.kcal} سعرة (${remKcal >= 0 ? "فاضل " + remKcal : "زيادة " + Math.abs(remKcal)}). الاستمرارية وزيادة الأوزان بالتدريج هما المفتاح!`;
              } else if (q.includes("تنشيف") || q.includes("cut") || q.includes("خسارة")) {
                reply = isEn
                  ? `For cutting: stay in a gentle 400–500 kcal deficit (your cut/goal target is ${targets.kcal} kcal), hit ${targets.protein}g protein daily, lift heavy, drink ${targets.water}L water, and walk 8k–10k steps.`
                  : `للتنشيف الصح: التزم بعجز 400–500 سعرة (هدفك الحالي ${targets.kcal} سعرة)، حافظ على ${targets.protein}جم بروتين يومياً، العب بأوزانك، اشرب ${targets.water} لتر مية، وامشي 8–10 آلاف خطوة يومياً.`;
              } else if (q.includes("بيت") || q.includes("home") || q.includes("بدائل")) {
                reply = isEn
                  ? `At home, use push-ups, pike push-ups, squats, lunges, glute bridges, and band/dumbbell rows. Check the Exercises tab with "Available to me" turned on!`
                  : `في البيت تقدر تعتمد على الضغط (Push-ups)، ضغط البايك، السكوات، اللانجز، الهيب بريدج، وتجديف الدمبل أو حبل المقاومة. افتح صفحة التمارين وفعل "المناسب ليا فقط" عشان تشوفهم كلهم!`;
              } else {
                reply = isEn
                  ? `Good question! With BMI ${bmi} and goal (${t().goals[user.goal]}), aim for ${targets.kcal} kcal/day, ${targets.protein}g protein, ${targets.water}L water, 7–8h sleep, and your ${user.days.length} weekly sessions.`
                  : `سؤال حلو! مع BMI ${bmi} وهدفك (${t().goals[user.goal]})، التزم يومياً بـ ${targets.kcal} سعرة، ${targets.protein}جم بروتين، ${targets.water} لتر مية، نوم 7–8 ساعات، و${user.days.length} أيام تمرين في الأسبوع. تحب تسألني عن الأكل قبل التمرين، البروتين، أو التنشيف؟`;
              }
              resolve(reply);
            }, 520);
          });
        }
      };

      // ===== CHIP HELPERS =====
      function renderEquipmentChips(container, selectedList, onToggle) {
        container.innerHTML = "";
        EQUIPMENT.forEach(eq => {
          const active = selectedList.includes(eq.key);
          const btn = document.createElement("button");
          btn.type = "button";
          btn.textContent = lang() === "en" ? eq.en : eq.ar;
          btn.className = "px-2.5 py-1.5 rounded-lg border text-xs font-medium transition cursor-pointer " +
            (active
              ? "bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]"
              : "bg-[var(--card)] text-[var(--foreground)] border-[var(--border)] hover:opacity-85");
          btn.addEventListener("click", () => onToggle(eq.key));
          container.appendChild(btn);
        });
      }

      function renderDayChips(container, selectedList, countEl, onToggle) {
        container.innerHTML = "";
        DAYS.forEach(d => {
          const active = selectedList.includes(d.key);
          const btn = document.createElement("button");
          btn.type = "button";
          btn.textContent = lang() === "en" ? d.enShort : d.ar;
          btn.className = "py-2 px-1 rounded-xl border text-xs font-semibold transition cursor-pointer " +
            (active
              ? "bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]"
              : "bg-[var(--background)] text-[var(--foreground)] border-[var(--border)] hover:opacity-85");
          btn.addEventListener("click", () => onToggle(d.key));
          container.appendChild(btn);
        });
        if (countEl) countEl.textContent = t().daysCount(selectedList.length);
      }

      function applyLocationButtons(selector, activeLoc) {
        document.querySelectorAll(selector).forEach(btn => {
          const loc = btn.dataset.regLoc || btn.dataset.profLoc;
          const active = loc === activeLoc;
          if (active) {
            btn.classList.add("bg-[var(--primary)]", "text-[var(--primary-foreground)]", "border-[var(--primary)]");
            btn.classList.remove("bg-[var(--background)]", "text-[var(--foreground)]", "border-[var(--border)]");
          } else {
            btn.classList.remove("bg-[var(--primary)]", "text-[var(--primary-foreground)]", "border-[var(--primary)]");
            btn.classList.add("bg-[var(--background)]", "text-[var(--foreground)]", "border-[var(--border)]");
          }
        });
      }

      // ===== AUTH LOGIC =====
      const authScreen = document.getElementById("authScreen");
      const appShell = document.getElementById("appShell");
      const tabLoginBtn = document.getElementById("tabLoginBtn");
      const tabRegisterBtn = document.getElementById("tabRegisterBtn");
      const loginForm = document.getElementById("loginForm");
      const registerForm = document.getElementById("registerForm");
      const loginError = document.getElementById("loginError");
      const savedAccountsBox = document.getElementById("savedAccountsBox");
      const savedAccountsList = document.getElementById("savedAccountsList");

      function switchAuthTab(tab) {
        const isLogin = tab === "login";
        loginForm.classList.toggle("hidden", !isLogin);
        registerForm.classList.toggle("hidden", isLogin);
        tabLoginBtn.setAttribute("aria-selected", String(isLogin));
        tabRegisterBtn.setAttribute("aria-selected", String(!isLogin));
        if (isLogin) {
          tabLoginBtn.classList.add("bg-[var(--card)]", "text-[var(--foreground)]", "shadow-sm");
          tabLoginBtn.classList.remove("text-[var(--muted-foreground)]");
          tabRegisterBtn.classList.remove("bg-[var(--card)]", "text-[var(--foreground)]", "shadow-sm");
          tabRegisterBtn.classList.add("text-[var(--muted-foreground)]");
        } else {
          tabRegisterBtn.classList.add("bg-[var(--card)]", "text-[var(--foreground)]", "shadow-sm");
          tabRegisterBtn.classList.remove("text-[var(--muted-foreground)]");
          tabLoginBtn.classList.remove("bg-[var(--card)]", "text-[var(--foreground)]", "shadow-sm");
          tabLoginBtn.classList.add("text-[var(--muted-foreground)]");
          setRegisterStep(1);
        }
      }

      function setRegisterStep(step) {
        regStep = step;
        document.getElementById("regStep1").classList.toggle("hidden", step !== 1);
        document.getElementById("regStep2").classList.toggle("hidden", step !== 2);
        const i2 = document.getElementById("step2Indicator");
        if (step === 1) {
          i2.classList.replace("bg-[var(--primary)]", "bg-[var(--card-border)]");
          document.getElementById("registerStepLabel").textContent = t().step1Label;
        } else {
          i2.classList.replace("bg-[var(--card-border)]", "bg-[var(--primary)]");
          document.getElementById("registerStepLabel").textContent = t().step2Label;
        }
      }

      function renderRegGoalAndGenderControls() {
        applyGenderButtons(".reg-gender-btn", regGender);
        document.querySelectorAll(".reg-goal-btn").forEach(btn => {
          const active = btn.dataset.regGoal === regGoal;
          if (active) {
            btn.classList.add("bg-[var(--primary)]", "text-[var(--primary-foreground)]", "border-[var(--primary)]");
            btn.classList.remove("bg-[var(--background)]", "text-[var(--foreground)]", "border-[var(--border)]");
          } else {
            btn.classList.remove("bg-[var(--primary)]", "text-[var(--primary-foreground)]", "border-[var(--primary)]");
            btn.classList.add("bg-[var(--background)]", "text-[var(--foreground)]", "border-[var(--border)]");
          }
        });
        updateRegCalPreview();
      }

      function updateRegCalPreview() {
        const tx = t();
        const age = Number(document.getElementById("regAge").value) || 23;
        const weight = Number(document.getElementById("regWeight").value) || 76;
        const height = Number(document.getElementById("regHeight").value) || 178;
        const targets = calcNutritionTargets({
          age, weight, height,
          gender: regGender,
          goal: regGoal,
          days: regDays
        });
        document.getElementById("regCalPreviewTarget").textContent = targets.kcal + " kcal";
        document.getElementById("regPrevProt").textContent = targets.protein + "g";
        document.getElementById("regPrevCarb").textContent = targets.carbs + "g";
        document.getElementById("regPrevFat").textContent = targets.fat + "g";
        document.getElementById("regPrevWater").textContent = targets.water + " " + tx.literUnit;
        document.getElementById("regStep2GoalLabel").textContent = `${tx.goal}: ${tx.goals[regGoal] || tx.goals.muscle}`;
        document.getElementById("regStep2CalMeta").textContent = `P: ${targets.protein}g • C: ${targets.carbs}g • F: ${targets.fat}g • ${targets.water} ${tx.literUnit}`;
        document.getElementById("regStep2CalValue").textContent = targets.kcal + " kcal";
      }

      function renderRegStep2Controls() {
        applyLocationButtons(".reg-loc-btn", regLocation);
        document.getElementById("regEquipmentSection").classList.toggle("hidden", regLocation !== "home");
        renderEquipmentChips(document.getElementById("regEquipmentChips"), regEquipment, (key) => {
          regEquipment = regEquipment.includes(key) ? regEquipment.filter(x => x !== key) : [...regEquipment, key];
          renderRegStep2Controls();
        });
        renderDayChips(document.getElementById("regDaysChips"), regDays, document.getElementById("regDaysCount"), (key) => {
          regDays = regDays.includes(key) ? regDays.filter(x => x !== key) : [...regDays, key];
          renderRegStep2Controls();
        });
        updateRegCalPreview();
      }

      function renderSavedAccounts() {
        if (!store.users.length) { savedAccountsBox.classList.add("hidden"); return; }
        savedAccountsBox.classList.remove("hidden");
        savedAccountsList.innerHTML = "";
        store.users.forEach(u => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] text-xs font-medium text-[var(--foreground)] hover:border-[var(--primary)] transition cursor-pointer";
          btn.textContent = u.firstName + " " + u.lastName;
          btn.addEventListener("click", () => {
            document.getElementById("loginIdentifier").value = u.identifier;
            document.getElementById("loginPassword").value = u.password;
            loginError.classList.add("hidden");
          });
          savedAccountsList.appendChild(btn);
        });
      }

      document.getElementById("authLangBtn").addEventListener("click", () => setLanguage(lang() === "ar" ? "en" : "ar"));
      document.getElementById("authThemeBtn").addEventListener("click", () => setTheme(store.settings.theme === "dark" ? "light" : "dark"));
      tabLoginBtn.addEventListener("click", () => switchAuthTab("login"));
      tabRegisterBtn.addEventListener("click", () => switchAuthTab("register"));

      ["regAge", "regWeight", "regHeight"].forEach(id => {
        document.getElementById(id).addEventListener("input", updateRegCalPreview);
      });
      document.querySelectorAll(".reg-gender-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          regGender = btn.dataset.regGender === "female" ? "female" : "male";
          renderRegGoalAndGenderControls();
        });
      });
      document.querySelectorAll(".reg-goal-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          regGoal = btn.dataset.regGoal;
          renderRegGoalAndGenderControls();
        });
      });

      document.getElementById("regAvatarInput").addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        compressImageFile(file, 160, (dataUrl) => {
          regAvatarDataUrl = dataUrl;
          renderAvatarEl(document.getElementById("regAvatarPreview"), { avatar: dataUrl }, "");
        });
      });

      document.querySelectorAll(".reg-loc-btn").forEach(btn => {
        btn.addEventListener("click", () => { regLocation = btn.dataset.regLoc; renderRegStep2Controls(); });
      });

      document.getElementById("regNextBtn").addEventListener("click", () => {
        const err = document.getElementById("regStep1Error");
        const fn = document.getElementById("regFirstName").value.trim();
        const ln = document.getElementById("regLastName").value.trim();
        const idf = document.getElementById("regIdentifier").value.trim().toLowerCase();
        const pw = document.getElementById("regPassword").value;
        if (!fn || !ln || !idf || pw.length < 4) { err.textContent = t().step1Err; err.classList.remove("hidden"); return; }
        if (store.users.some(u => u.identifier === idf)) { err.textContent = t().dupErr; err.classList.remove("hidden"); return; }
        err.classList.add("hidden");
        updateRegCalPreview();
        setRegisterStep(2);
      });

      document.getElementById("regBackBtn").addEventListener("click", () => setRegisterStep(1));

      registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const err = document.getElementById("regStep2Error");
        if (regDays.length === 0) { err.textContent = t().step2Err; err.classList.remove("hidden"); return; }
        err.classList.add("hidden");

        const age = Number(document.getElementById("regAge").value) || 23;
        const weight = Number(document.getElementById("regWeight").value) || 76;
        const height = Number(document.getElementById("regHeight").value) || 178;

        const newUser = {
          id: "u_" + Date.now(),
          customId: generateDefaultId(),
          firstName: document.getElementById("regFirstName").value.trim(),
          lastName: document.getElementById("regLastName").value.trim(),
          identifier: document.getElementById("regIdentifier").value.trim().toLowerCase(),
          password: document.getElementById("regPassword").value,
          avatar: regAvatarDataUrl,
          age,
          weight,
          height,
          gender: regGender,
          goal: regGoal,
          location: regLocation,
          equipment: regLocation === "home" ? [...regEquipment] : [],
          days: [...regDays],
          nutritionTargets: calcNutritionTargets({ age, weight, height, gender: regGender, goal: regGoal, days: regDays }),
          schedule: null,
          meals: [],
          chatHistory: []
        };

        store.users.push(newUser);
        store.currentUserId = newUser.id;
        saveStore();

        regAvatarDataUrl = ""; regGender = "male"; regGoal = "fatloss"; regLocation = "gym"; regEquipment = ["dumbbell", "band"]; regDays = ["sat", "mon", "wed"];
        renderAvatarEl(document.getElementById("regAvatarPreview"), null, t().photoFallback);
        registerForm.reset();
        renderRegGoalAndGenderControls();
        renderRegStep2Controls();
        enterApp("home");
        showToast(t().toastWelcome(newUser.firstName));
      });

      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const idf = document.getElementById("loginIdentifier").value.trim().toLowerCase();
        const pw = document.getElementById("loginPassword").value;
        const found = store.users.find(u => u.identifier === idf && u.password === pw);
        if (!found) { loginError.textContent = t().loginErr; loginError.classList.remove("hidden"); return; }
        loginError.classList.add("hidden");
        store.currentUserId = found.id;
        saveStore();
        enterApp("home");
        showToast(t().toastBack(found.firstName));
      });

      document.getElementById("demoQuickLoginBtn").addEventListener("click", () => {
        let demo = store.users.find(u => u.identifier === "demo@7are2a.app" || u.identifier === "demo@forma.app");
        if (!demo) {
          demo = {
            id: "u_demo", customId: "HRQ-1001", firstName: "كريم", lastName: "عادل",
            identifier: "demo@7are2a.app", password: "1234", avatar: "",
            age: 24, weight: 78, height: 179, gender: "male", goal: "muscle", location: "gym",
            equipment: [], days: ["sat", "mon", "wed", "thu"], schedule: null, meals: [], chatHistory: []
          };
          demo.nutritionTargets = calcNutritionTargets(demo);
          store.users.push(demo);
        }
        store.currentUserId = demo.id;
        saveStore();
        enterApp("home");
        showToast(t().toastDemo);
      });

      function logout() {
        setIslandOpen(false);
        cancelTypingAnimations();
        store.currentUserId = null;
        saveStore();
        appShell.classList.add("hidden");
        authScreen.classList.remove("hidden");
        switchAuthTab("login");
        renderSavedAccounts();
        loginError.classList.add("hidden");
        animateCodeTypingInSection(authScreen);
      }

      document.getElementById("islandLogoutBtn").addEventListener("click", logout);
      document.getElementById("classicLogoutBtn").addEventListener("click", logout);
      document.getElementById("profileLogoutBtn").addEventListener("click", logout);
      document.getElementById("calEditGoalBtn").addEventListener("click", () => switchAppTab("profile"));

      // ===== APP NAVIGATION =====
      const VIEW_IDS = {
        home: "viewHome",
        schedule: "viewSchedule",
        calories: "viewCalories",
        exercises: "viewExercises",
        profile: "viewProfile",
        settings: "viewSettings"
      };

      function syncNavButtons(tab) {
        document.querySelectorAll(".island-nav-btn").forEach(btn => {
          const active = btn.dataset.nav === tab;
          btn.setAttribute("aria-current", active ? "page" : "false");
          if (active) {
            btn.style.background = "var(--primary)";
            btn.style.color = "var(--primary-foreground)";
          } else {
            btn.style.background = "var(--island-tile)";
            btn.style.color = "var(--island-fg)";
          }
        });

        document.querySelectorAll(".classic-nav-btn").forEach(btn => {
          const active = btn.dataset.nav === tab;
          btn.setAttribute("aria-current", active ? "page" : "false");
          btn.classList.toggle("is-active", active);
          btn.classList.toggle("text-[var(--muted-foreground)]", !active);
        });
      }

      function switchAppTab(tab) {
        currentTab = tab;
        setIslandOpen(false);
        updateIslandHeader();

        Object.entries(VIEW_IDS).forEach(([key, id]) => {
          document.getElementById(id).classList.toggle("hidden", key !== tab);
        });

        syncNavButtons(tab);

        if (tab === "home") renderHome();
        if (tab === "schedule") renderSchedule();
        if (tab === "calories") renderCalories();
        if (tab === "exercises") renderExercisesLibrary();
        if (tab === "profile") renderProfile();
        if (tab === "settings") renderSettings();

        window.scrollTo({ top: 0, behavior: "instant" });
        animateCodeTypingInSection(document.getElementById(VIEW_IDS[tab]));
      }

      document.querySelectorAll(".island-nav-btn, .classic-nav-btn").forEach(btn => {
        btn.addEventListener("click", () => switchAppTab(btn.dataset.nav));
      });

      function enterApp(tab) {
        authScreen.classList.add("hidden");
        appShell.classList.remove("hidden");
        const user = getCurrentUser();
        if (user && user.days && user.days.length > 0) {
          const today = getTodayKey();
          selectedScheduleDayKey = user.days.includes(today) ? today : user.days[0];
        }
        switchAppTab(tab || "home");
      }

      // ===== RENDER HOME =====
      function renderHome() {
        const user = getCurrentUser();
        if (!user) return;
        const tx = t();
        renderAvatarEl(document.getElementById("homeAvatar"), user);
        document.getElementById("homeUserName").textContent = user.firstName + " " + user.lastName;
        document.getElementById("homeLocationBadge").textContent = user.location === "gym" ? tx.gym : tx.home;
        document.getElementById("homeDaysBadge").textContent = tx.daysPerWeek(user.days.length);
        document.getElementById("homeIdBadge").textContent = "ID: " + (user.customId || "-");
        document.getElementById("homeAge").textContent = String(user.age);
        document.getElementById("homeWeight").textContent = user.weight + " " + tx.kgUnit;
        document.getElementById("homeHeight").textContent = user.height + " " + tx.cmUnit;
        const bmi = calcBmi(user.weight, user.height);
        document.getElementById("homeBmi").textContent = bmi ? String(bmi) : "-";

        const calTotal = getTodayMeals(user).reduce((s, m) => s + (m.kcal || 0), 0);
        const homeTargets = calcNutritionTargets(user);
        const homeDiff = homeTargets.kcal - calTotal;
        document.getElementById("homeGoalBadge").textContent = tx.goalsShort[user.goal] || tx.goalsShort.muscle;
        document.getElementById("homeCalTotal").textContent = `${calTotal} / ${homeTargets.kcal} kcal`;
        const homeBar = document.getElementById("homeCalProgressBar");
        homeBar.style.width = (homeTargets.kcal ? Math.min(100, Math.round((calTotal / homeTargets.kcal) * 100)) : 0) + "%";
        homeBar.style.background = homeDiff < 0 ? "var(--error)" : "var(--primary)";
        document.getElementById("homeCalMacroLine").textContent = tx.homeCalMacroLine(homeTargets.protein, homeTargets.carbs, homeTargets.fat);
        const homeRem = document.getElementById("homeCalRemaining");
        homeRem.textContent = homeDiff >= 0 ? tx.calRemaining(homeDiff) : tx.calOver(Math.abs(homeDiff));
        homeRem.style.color = homeDiff < 0 ? "var(--error)" : "var(--foreground)";

        const tag = document.getElementById("homeSplitTag");
        const sub = document.getElementById("homeScheduleSubtitle");
        const btnLbl = document.getElementById("openBuilderBtnLabel");
        const todayCard = document.getElementById("homeTodayCard");

        if (user.schedule) {
          const splitInfo = getSplitInfo(user.schedule.splitId);
          tag.textContent = splitInfo.name;
          tag.classList.remove("hidden");
          sub.textContent = user.schedule.mode === "ai" ? tx.planSubAi : tx.planSubManual;
          btnLbl.textContent = tx.editPlanBtn;
          const todayKey = getTodayKey();
          const dayObj = user.schedule.days[todayKey];
          if (dayObj) {
            todayCard.classList.remove("hidden");
            document.getElementById("homeTodayDayLabel").textContent = tx.todayWorkout(getDayLabel(todayKey));
            const templates = SPLIT_DAY_TEMPLATES[user.schedule.splitId] || SPLIT_DAY_TEMPLATES.ppl;
            const tpl = templates[dayObj.templateIndex] || null;
            document.getElementById("homeTodayTitle").textContent = dayObj.isRest ? tx.restTitle : (tpl ? (lang() === "en" ? tpl.en : tpl.ar) : tx.train);
            const progWrap = document.getElementById("homeTodayProgressWrap");
            if (dayObj.isRest) { progWrap.classList.add("hidden"); }
            else {
              progWrap.classList.remove("hidden");
              const total = dayObj.exercises.length;
              const done = dayObj.exercises.filter(x => x.done).length;
              document.getElementById("homeTodayProgressText").textContent = `${done} / ${total}`;
              document.getElementById("homeTodayProgressBar").style.width = (total ? Math.round((done / total) * 100) : 0) + "%";
            }
          }
        } else {
          tag.classList.add("hidden");
          sub.textContent = tx.planSubEmpty;
          btnLbl.textContent = tx.createPlanBtn;
          todayCard.classList.add("hidden");
        }

        const strip = document.getElementById("homeWeekStrip");
        strip.innerHTML = "";
        const todayKey = getTodayKey();
        DAYS.forEach(d => {
          const isTrain = user.days.includes(d.key);
          const isToday = d.key === todayKey;
          const cell = document.createElement("button");
          cell.type = "button";
          cell.className = "py-2 px-1 rounded-xl border text-center transition cursor-pointer " +
            (isTrain ? "bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]" : "bg-[var(--background)] text-[var(--muted-foreground)] border-[var(--card-border)]") +
            (isToday ? " ring-2 ring-[var(--accent)] ring-offset-1 ring-offset-[var(--card)]" : "");
          cell.innerHTML = `<span class="block text-xs font-bold">${getDayLabel(d.key, true)}</span><span class="block text-xs opacity-80 mt-0.5">${isTrain ? tx.train : tx.rest}</span>`;
          cell.addEventListener("click", () => { selectedScheduleDayKey = d.key; switchAppTab("schedule"); });
          strip.appendChild(cell);
        });

        const eqCard = document.getElementById("homeEquipSummaryCard");
        const eqTags = document.getElementById("homeEquipTags");
        if (user.location === "home") {
          eqCard.classList.remove("hidden");
          eqTags.innerHTML = "";
          (user.equipment && user.equipment.length ? user.equipment : ["bodyweight"]).forEach(k => {
            const span = document.createElement("span");
            span.className = "px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--card-border)] text-xs text-[var(--foreground)]";
            span.textContent = getEquipLabel(k);
            eqTags.appendChild(span);
          });
        } else { eqCard.classList.add("hidden"); }
      }

      document.getElementById("goToScheduleBtn").addEventListener("click", () => { selectedScheduleDayKey = getTodayKey(); switchAppTab("schedule"); });
      document.getElementById("homeOpenCaloriesBtn").addEventListener("click", () => switchAppTab("calories"));

      // ===== RENDER SCHEDULE =====
      function renderSchedule() {
        const user = getCurrentUser();
        if (!user) return;
        const tx = t();
        const empty = document.getElementById("scheduleEmpty");
        const content = document.getElementById("scheduleContent");
        if (!user.schedule) { empty.classList.remove("hidden"); content.classList.add("hidden"); return; }
        empty.classList.add("hidden"); content.classList.remove("hidden");

        const sched = user.schedule;
        const splitInfo = getSplitInfo(sched.splitId);
        document.getElementById("scheduleSplitName").textContent = splitInfo.name;
        document.getElementById("scheduleModeBadge").textContent = sched.mode === "ai" ? tx.badgeAi : tx.badgeManual;
        document.getElementById("scheduleMetaText").textContent = (user.location === "gym" ? tx.gymShort : tx.homeShort) + " • " + tx.goals[user.goal] + " • " + tx.daysPerWeek(user.days.length);

        const aiNote = document.getElementById("scheduleAiNote");
        if (sched.mode === "ai") {
          const bmi = calcBmi(user.weight, user.height);
          const locNote = user.location === "gym" ? tx.aiLocGym : tx.aiLocHome((user.equipment || []).length ? user.equipment.map(getEquipLabel).join(lang() === "en" ? ", " : "، ") : tx.bodyweight);
          aiNote.textContent = tx.aiReason(splitInfo.name, user.days.length, tx.goals[user.goal], bmi, bmiCategory(bmi), locNote);
          aiNote.classList.remove("hidden");
        } else { aiNote.classList.add("hidden"); }

        document.getElementById("apiJsonBox").textContent = JSON.stringify({
          endpoint: sched.endpoint, request: { ...sched.requestPayload, userId: user.customId }, mode: sched.mode, splitId: sched.splitId, generatedAt: sched.generatedAt
        }, null, 2);

        const dayTabs = document.getElementById("scheduleDayTabs");
        dayTabs.innerHTML = "";
        DAYS.forEach(d => {
          const dayData = sched.days[d.key];
          const active = d.key === selectedScheduleDayKey;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.setAttribute("role", "tab");
          btn.setAttribute("aria-selected", String(active));
          btn.className = "px-3.5 py-2 rounded-xl border text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer " +
            (active ? "bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]" : "bg-[var(--card)] text-[var(--foreground)] border-[var(--border)]");
          btn.textContent = getDayLabel(d.key) + (dayData && dayData.isRest ? " " + tx.restTag : "");
          btn.addEventListener("click", () => { selectedScheduleDayKey = d.key; renderSchedule(); });
          dayTabs.appendChild(btn);
        });

        const currentDay = sched.days[selectedScheduleDayKey] || { isRest: true, templateIndex: -1, exercises: [] };
        document.getElementById("selectedDayName").textContent = getDayLabel(selectedScheduleDayKey);
        const templates = SPLIT_DAY_TEMPLATES[sched.splitId] || SPLIT_DAY_TEMPLATES.ppl;
        const tpl = templates[currentDay.templateIndex];
        document.getElementById("selectedDayFocus").textContent = currentDay.isRest ? tx.restTitle : (tpl ? (lang() === "en" ? tpl.en : tpl.ar) : tx.train);

        const progWrap = document.getElementById("selectedDayProgressWrap");
        const progBar = document.getElementById("selectedDayProgressBar");
        const countBadge = document.getElementById("selectedDayCount");
        const listEl = document.getElementById("selectedDayExercises");
        listEl.innerHTML = "";

        if (currentDay.isRest) {
          progWrap.classList.add("hidden");
          countBadge.textContent = tx.recoveryBadge;
          const restBox = document.createElement("div");
          restBox.className = "p-4 rounded-xl bg-[var(--background)] border border-[var(--card-border)] text-center space-y-1";
          restBox.innerHTML = `<p class="text-sm font-semibold text-[var(--foreground)]">${tx.restCardTitle}</p><p class="text-xs text-[var(--muted-foreground)]">${tx.restCardSub}</p>`;
          listEl.appendChild(restBox);
        } else {
          progWrap.classList.remove("hidden");
          const total = currentDay.exercises.length;
          const done = currentDay.exercises.filter(e => e.done).length;
          countBadge.textContent = tx.exCount(done, total);
          progBar.style.width = (total ? Math.round((done / total) * 100) : 0) + "%";
          const restLabel = tx.restSec[sched.goalAtGeneration || user.goal] || tx.restSec.muscle;

          currentDay.exercises.forEach(item => {
            const ex = getExerciseById(item.id);
            const disp = ex ? getExerciseDisplay(ex) : { title: item.id, sub: "" };
            const card = document.createElement("div");
            card.className = "flex items-start gap-3 p-3.5 rounded-xl border transition " + (item.done ? "bg-[var(--background)] border-[var(--success)] opacity-85" : "bg-[var(--background)] border-[var(--card-border)]");
            const chk = document.createElement("button");
            chk.type = "button";
            chk.className = "w-5 h-5 mt-0.5 rounded-md border flex items-center justify-center shrink-0 cursor-pointer transition";
            chk.style.borderColor = item.done ? "var(--success)" : "var(--border)";
            chk.style.backgroundColor = item.done ? "var(--success)" : "transparent";
            if (item.done) chk.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--primary-foreground)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
            chk.addEventListener("click", () => { item.done = !item.done; saveStore(); renderSchedule(); });

            const body = document.createElement("div");
            body.className = "flex-1 min-w-0";
            const title = document.createElement("p");
            title.className = "text-sm font-semibold text-[var(--foreground)] " + (item.done ? "line-through text-[var(--muted-foreground)]" : "");
            title.textContent = disp.title;
            const sub = document.createElement("p");
            sub.className = "text-xs text-[var(--muted-foreground)] mt-0.5";
            sub.textContent = disp.sub;
            const meta = document.createElement("div");
            meta.className = "flex flex-wrap items-center gap-1.5 mt-2";
            [ex ? getMuscleLabel(ex.muscle) : "", tx.setsReps(item.sets, item.reps), tx.restTime(restLabel), ex ? getMatchedEquipmentText(ex, user) : ""].filter(Boolean).forEach(txt => {
              const tag = document.createElement("span");
              tag.className = "px-2 py-0.5 rounded-md bg-[var(--card)] border border-[var(--card-border)] text-xs text-[var(--foreground)] tabular-nums";
              tag.textContent = txt;
              meta.appendChild(tag);
            });
            body.appendChild(title); body.appendChild(sub); body.appendChild(meta);
            const showBtn = document.createElement("button");
            showBtn.type = "button";
            showBtn.className = "mt-2 px-3 py-1.5 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-semibold hover:opacity-90 transition cursor-pointer";
            showBtn.textContent = lang() === "en" ? "Watch on YouTube" : "مشاهدة على YouTube";
            showBtn.addEventListener("click", () => {
              const q = encodeURIComponent((ex ? ex.en : item.id) + " exercise proper form");
              window.open(`https://www.youtube.com/results?search_query=${q}`, "_blank", "noopener,noreferrer");
            });
            body.appendChild(showBtn);
            card.appendChild(chk); card.appendChild(body);
            listEl.appendChild(card);
          });
        }
      }

      // ===== EXERCISE GUIDE MODAL (SVG + Gemini API + Cache) =====
      const EXERCISE_GUIDE_CACHE_KEY = "hare2a_exercise_guides_v1";
      let exerciseGuideCache = {};
      try { exerciseGuideCache = JSON.parse(localStorage.getItem(EXERCISE_GUIDE_CACHE_KEY) || "{}"); } catch (_) {}

      function buildMuscleSvg(muscle) {
        const colors = {
          chest: "#14b8a6", back: "#0284c7", shoulders: "#f59e0b",
          biceps: "#22c55e", triceps: "#ec4899", legs: "#3b82f6", core: "#eab308"
        };
        const hi = colors[muscle] || "#14b8a6";
        const isBack = muscle === "back" || muscle === "triceps";
        return `
          <svg viewBox="0 0 220 120" class="w-full max-w-[240px] h-28" aria-hidden="true">
            <circle cx="110" cy="18" r="9" fill="none" stroke="currentColor" stroke-width="2" opacity="0.7" />
            <path d="M84 34 Q110 29 136 34 L144 68 L126 70 L122 52 L98 52 L94 70 L76 68 Z"
              fill="${(muscle === "chest" || muscle === "back") ? hi : "none"}" fill-opacity="0.28"
              stroke="${(muscle === "chest" || muscle === "back") ? hi : "currentColor"}" stroke-width="2" />
            <circle cx="82" cy="38" r="6" fill="${muscle === "shoulders" ? hi : "none"}" stroke="${muscle === "shoulders" ? hi : "currentColor"}" stroke-width="2" />
            <circle cx="138" cy="38" r="6" fill="${muscle === "shoulders" ? hi : "none"}" stroke="${muscle === "shoulders" ? hi : "currentColor"}" stroke-width="2" />
            <path d="M78 44 L66 74" stroke="${(muscle === "biceps" || muscle === "triceps") && !isBack ? hi : "currentColor"}" stroke-width="5" stroke-linecap="round" opacity="0.8" />
            <path d="M142 44 L154 74" stroke="${(muscle === "biceps" || muscle === "triceps") && isBack ? hi : "currentColor"}" stroke-width="5" stroke-linecap="round" opacity="0.8" />
            <rect x="94" y="54" width="32" height="18" rx="4" fill="${muscle === "core" ? hi : "none"}" fill-opacity="0.3" stroke="${muscle === "core" ? hi : "currentColor"}" stroke-width="1.8" />
            <path d="M96 72 L90 112 M124 72 L130 112" stroke="${muscle === "legs" ? hi : "currentColor"}" stroke-width="7" stroke-linecap="round" opacity="${muscle === "legs" ? "0.9" : "0.55"}" />
          </svg>`;
      }

      async function fetchExerciseGuideFromGemini(ex, forceRefresh = false) {
        const cacheKey = `${lang()}_${ex.id}`;
        if (!forceRefresh && exerciseGuideCache[cacheKey]) return exerciseGuideCache[cacheKey];

        const apiKey = (store.settings.apiKey || "").trim();
        if (!apiKey) {
          return {
            target: getMuscleLabel(ex.muscle),
            steps: lang() === "en"
              ? ["Add your Gemini API key in Settings to fetch detailed steps automatically.", "Keep your core braced and control both lowering and lifting phases."]
              : ["أضف مفتاح Gemini API من الإعدادات لجلب خطوات مفصلة تلقائيًا.", "حافظ على ثبات الجذع وتحكم في النزول والطلوع."],
            mistakes: lang() === "en"
              ? ["Using momentum or arching your lower back."]
              : ["الاندفاع بالوزن أو تقوس الظهر."],
            searchQuery: `${ex.en} exercise form`
          };
        }

        const preferredModel = (store.settings.geminiModel || "auto").trim();
        const defaultCandidates = ["gemini-3.5-flash-lite", "gemini-2.5-flash", "gemini-2.0-flash"];
        const candidates = preferredModel === "auto"
          ? defaultCandidates
          : [preferredModel, ...defaultCandidates.filter(m => m !== preferredModel)];

        const prompt = lang() === "en"
          ? `Give concise form guide for "${ex.en}" (${ex.muscle}). Return JSON only: {"target":"","steps":["step 1","step 2","step 3"],"mistakes":["mistake 1"],"searchQuery":"${ex.en} exercise form"}`
          : `اعطني شرحًا مختصرًا لتمرين "${ex.ar}" (${ex.en}). أرجع JSON فقط: {"target":"","steps":["خطوة 1","خطوة 2","خطوة 3"],"mistakes":["خطأ شائع"],"searchQuery":"${ex.en} exercise form"}`;

        let lastErr = null;
        for (const model of candidates) {
          const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
          try {
            const resp = await fetch(url, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: "application/json" }
              })
            });
            if (!resp.ok) {
              const errData = await resp.json().catch(() => null);
              lastErr = new Error(errData?.error?.message || `HTTP ${resp.status}`);
              continue;
            }
            const data = await resp.json();
            const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
            const parsed = JSON.parse(raw.replace(/```json|```/gi, "").trim());
            exerciseGuideCache[cacheKey] = parsed;
            try { localStorage.setItem(EXERCISE_GUIDE_CACHE_KEY, JSON.stringify(exerciseGuideCache)); } catch (_) {}
            return parsed;
          } catch (e) {
            lastErr = e;
          }
        }
        throw lastErr || new Error(lang() === "en" ? "Gemini guide request failed" : "فشل جلب شرح التمرين من Gemini");
      }

      let activeGuideExercise = null;
      async function openExerciseGuide(ex, forceRefresh = false) {
        if (!ex) return;
        activeGuideExercise = ex;
        const modal = document.getElementById("exerciseGuideModal");
        const disp = getExerciseDisplay(ex);
        const isEn = lang() === "en";
        document.getElementById("exGuideTitle").textContent = disp.title;
        document.getElementById("exGuideMeta").textContent = `${disp.sub} • ${getMuscleLabel(ex.muscle)}`;
        document.getElementById("exGuideDiagram").innerHTML = buildMuscleSvg(ex.muscle);
        document.getElementById("exGuideBody").innerHTML = "";
        document.getElementById("exGuideLoadingText").textContent = isEn ? "Fetching exercise guide from Gemini..." : "جاري جلب شرح التمرين عبر Gemini...";
        document.getElementById("exGuideYoutubeLink").textContent = isEn ? "Watch on YouTube" : "مشاهدة على YouTube";
        document.getElementById("exGuideRefreshBtn").textContent = isEn ? "Refresh with AI" : "تحديث بالـ AI";
        document.getElementById("exGuideLoading").classList.remove("hidden");
        modal.classList.remove("hidden");

        try {
          const guide = await fetchExerciseGuideFromGemini(ex, forceRefresh);
          const q = encodeURIComponent(guide.searchQuery || `${ex.en} proper form`);
          document.getElementById("exGuideYoutubeLink").href = `https://www.youtube.com/results?search_query=${q}`;
          const stepsHtml = (guide.steps || []).map(s => `<li>${s}</li>`).join("");
          const mistakesHtml = (guide.mistakes || []).map(m => `<li>${m}</li>`).join("");
          document.getElementById("exGuideBody").innerHTML = `
            <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--card-border)]">
              <p class="font-bold text-[var(--primary)] mb-1">${isEn ? "Execution Steps" : "خطوات التنفيذ"}</p>
              <ol class="list-decimal list-inside space-y-1">${stepsHtml}</ol>
            </div>
            <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--card-border)]">
              <p class="font-bold text-[var(--warning)] mb-1">${isEn ? "Common Mistakes" : "أخطاء تجنبها"}</p>
              <ul class="list-disc list-inside space-y-1">${mistakesHtml}</ul>
            </div>`;
        } catch (err) {
          document.getElementById("exGuideBody").innerHTML = `<p class="text-[var(--error)]">${err.message}</p>`;
        } finally {
          document.getElementById("exGuideLoading").classList.add("hidden");
        }
      }

      document.getElementById("closeExGuideBtn").addEventListener("click", () => document.getElementById("exerciseGuideModal").classList.add("hidden"));
      document.getElementById("exerciseGuideModal").addEventListener("click", (e) => {
        if (e.target.id === "exerciseGuideModal") e.currentTarget.classList.add("hidden");
      });
      document.getElementById("exGuideRefreshBtn").addEventListener("click", () => {
        if (activeGuideExercise) openExerciseGuide(activeGuideExercise, true);
      });

      document.getElementById("toggleApiJsonBtn").addEventListener("click", () => document.getElementById("apiJsonBox").classList.toggle("hidden"));

      // ===== CALORIES / MEAL SCANNER (LIVE GEMINI VISION ONLY) =====
      function showMealErrorCard(container, message) {
        container.innerHTML = "";
        const p = document.createElement("p");
        p.className = "text-xs font-semibold text-[var(--error)] leading-relaxed";
        p.textContent = message;
        container.appendChild(p);
      }

      async function detectMealWithGemini(dataUrl, apiKey) {
        const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
        if (!match) throw new Error("INVALID_IMAGE");
        const mimeType = match[1];
        const base64Data = match[2];
        const isEn = lang() === "en";

        const prompt = isEn
          ? 'Look strictly at this image and identify the actual food/meal visible. Do NOT use any preset list. Return ONLY a valid JSON object with keys: "arName", "enName", "kcal" (number), "protein" (number), "carbs" (number), "fat" (number), "fiber" (number), "arTiming", "enTiming", "arFit", "enFit", "arPortion", "enPortion", "arTip", "enTip".'
          : 'انظر إلى هذه الصورة فقط وحدد الأكلة الفعلية الظاهرة فيها بدون أي قوائم جاهزة أو افتراضية. أرجع JSON فقط بالمفاتيح: "arName", "enName", "kcal" (رقم), "protein" (رقم), "carbs" (رقم), "fat" (رقم), "fiber" (رقم), "arTiming", "enTiming", "arFit", "enFit", "arPortion", "enPortion", "arTip", "enTip".';

        const preferredModel = (store.settings.geminiModel || "auto").trim();
        const defaultCandidates = ["gemini-3.5-flash-lite", "gemini-2.5-flash", "gemini-2.0-flash"];
        const candidates = preferredModel === "auto"
          ? defaultCandidates
          : [preferredModel, ...defaultCandidates.filter(m => m !== preferredModel)];

        let data = null;
        let lastError = null;
        for (const model of candidates) {
          const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
          const resp = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{
                parts: [
                  { text: prompt },
                  { inline_data: { mime_type: mimeType, data: base64Data } }
                ]
              }],
              generationConfig: { responseMimeType: "application/json" }
            })
          });

          try { data = await resp.json(); } catch (_) { data = null; }

          if (resp.ok) {
            lastError = null;
            break;
          }

          const apiMsg = data?.error?.message || `HTTP ${resp.status}`;
          lastError = new Error(`[${model}] ${apiMsg}`);
          const lower = apiMsg.toLowerCase();
          const canRetry = preferredModel === "auto" && (resp.status === 404 || lower.includes("no longer available") || lower.includes("not found") || lower.includes("not supported"));
          if (!canRetry) throw lastError;
        }
        if (lastError) throw lastError;

        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        if (!text) throw new Error("EMPTY_RESPONSE");

        let parsed;
        try {
          parsed = JSON.parse(text);
        } catch (_) {
          const cleaned = text.replace(/```json|```/gi, "").trim();
          parsed = JSON.parse(cleaned);
        }

        return {
          id: "gemini_" + Date.now(),
          arName: parsed.arName || parsed.enName || "أكلة مكتشفة",
          enName: parsed.enName || parsed.arName || "Detected Meal",
          kcal: Number(parsed.kcal) || 0,
          protein: Number(parsed.protein) || 0,
          carbs: Number(parsed.carbs) || 0,
          fat: Number(parsed.fat) || 0,
          fiber: Number(parsed.fiber) || 0,
          arTiming: parsed.arTiming || "حسب احتياجك اليومي",
          enTiming: parsed.enTiming || "Fits your daily target",
          arFit: parsed.arFit || "مبني على تحليل الصورة",
          enFit: parsed.enFit || "Based on photo analysis",
          arPortion: parsed.arPortion || "الكمية الظاهرة في الصورة",
          enPortion: parsed.enPortion || "Portion shown in photo",
          arTip: parsed.arTip || "اشرب مياه كفاية مع الوجبة",
          enTip: parsed.enTip || "Stay hydrated with your meal"
        };
      }

      function handleMealPhotoInput(e) {
        const user = getCurrentUser();
        const file = e.target.files && e.target.files[0];
        if (!file || !user) return;
        e.target.value = "";

        const apiKey = (store.settings.apiKey || "").trim();
        const resCard = document.getElementById("mealResultCard");
        const spin = document.getElementById("mealAnalyzingSpinner");

        compressImageFile(file, 768, async (dataUrl) => {
          pendingMealPhoto = dataUrl;
          const img = document.getElementById("mealPreviewImg");
          img.src = dataUrl;
          img.classList.remove("hidden");
          document.getElementById("mealPreviewEmpty").classList.add("hidden");

          resCard.classList.add("hidden");
          if (!apiKey) {
            spin.classList.add("hidden");
            const msg = lang() === "en"
              ? "Please add your Gemini API key in Settings first so the camera can send the meal directly to Gemini."
              : "لازم تضيف مفتاح Gemini API الأول من الإعدادات عشان الكاميرا تبعت الأكلة لـ Gemini مباشرة (بدون أي أكلات مسجلة).";
            showMealErrorCard(resCard, msg);
            resCard.classList.remove("hidden");
            showToast(msg);
            return;
          }

          spin.classList.remove("hidden");
          try {
            const detected = await detectMealWithGemini(dataUrl, apiKey);
            spin.classList.add("hidden");
            renderMealAdviceCard(resCard, detected);
            resCard.classList.remove("hidden");

            if (!Array.isArray(user.meals)) user.meals = [];
            user.meals.unshift({
              id: "m_" + Date.now(),
              presetId: detected.id,
              arName: detected.arName,
              enName: detected.enName,
              arTiming: detected.arTiming,
              enTiming: detected.enTiming,
              photo: dataUrl,
              kcal: detected.kcal,
              protein: detected.protein,
              carbs: detected.carbs,
              fat: detected.fat,
              fiber: detected.fiber,
              createdAt: new Date().toISOString(),
              dateStr: getTodayDateStr()
            });
            pendingMealPhoto = "";
            saveStore();
            renderCalories();
            showToast(t().mealSaved);
          } catch (err) {
            spin.classList.add("hidden");
            const errText = (lang() === "en" ? "Gemini vision failed: " : "تعذر تحليل الصورة من Gemini: ") + (err && err.message ? err.message : "Unknown error");
            showMealErrorCard(resCard, errText);
            resCard.classList.remove("hidden");
            showToast(errText);
          }
        });
      }

      document.getElementById("mealCameraInput").addEventListener("change", handleMealPhotoInput);
      document.getElementById("mealGalleryInput").addEventListener("change", handleMealPhotoInput);

      function renderMealAdviceCard(container, preset) {
        const tx = t();
        const isEn = lang() === "en";
        container.innerHTML = "";

        const head = document.createElement("div");
        head.className = "flex items-center justify-between gap-2";
        const name = document.createElement("h4");
        name.className = "text-sm font-bold text-[var(--foreground)]";
        name.textContent = isEn ? preset.enName : preset.arName;
        const kcalBadge = document.createElement("span");
        kcalBadge.className = "px-2.5 py-0.5 rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-bold tabular-nums shrink-0";
        kcalBadge.textContent = preset.kcal + " kcal";
        head.appendChild(name); head.appendChild(kcalBadge);
        container.appendChild(head);

        const grid = document.createElement("div");
        grid.className = "grid grid-cols-4 gap-1.5 text-center";
        [
          { lbl: tx.sumProt, val: preset.protein + "g", col: "var(--primary)" },
          { lbl: tx.sumCarb, val: preset.carbs + "g", col: "var(--accent)" },
          { lbl: tx.sumFat, val: preset.fat + "g", col: "var(--warning)" },
          { lbl: tx.sumFiber, val: preset.fiber + "g", col: "var(--success)" }
        ].forEach(m => {
          const box = document.createElement("div");
          box.className = "p-2 rounded-xl bg-[var(--card)] border border-[var(--card-border)]";
          box.innerHTML = `<p class="text-xs text-[var(--muted-foreground)]">${m.lbl}</p><p class="text-sm font-bold tabular-nums mt-0.5" style="color:${m.col}">${m.val}</p>`;
          grid.appendChild(box);
        });
        container.appendChild(grid);

        const info = document.createElement("div");
        info.className = "space-y-1.5 text-xs leading-relaxed text-[var(--foreground)]";
        [
          [tx.timingLbl, isEn ? preset.enTiming : preset.arTiming],
          [tx.fitLbl, isEn ? preset.enFit : preset.arFit],
          [tx.portionLbl, isEn ? preset.enPortion : preset.arPortion],
          [tx.reminderLbl, isEn ? preset.enTip : preset.arTip]
        ].forEach(([lbl, val]) => {
          const p = document.createElement("p");
          const strong = document.createElement("strong");
          strong.style.color = "var(--primary)";
          strong.textContent = lbl + " ";
          p.appendChild(strong);
          p.appendChild(document.createTextNode(val));
          info.appendChild(p);
        });
        container.appendChild(info);
      }

      function renderCalories() {
        const user = getCurrentUser();
        if (!user) return;
        const tx = t();
        const meals = getTodayMeals(user);
        const targets = calcNutritionTargets(user);

        const totK = meals.reduce((s, m) => s + (m.kcal || 0), 0);
        const totP = meals.reduce((s, m) => s + (m.protein || 0), 0);
        const totC = meals.reduce((s, m) => s + (m.carbs || 0), 0);
        const totF = meals.reduce((s, m) => s + (m.fat || 0), 0);

        document.getElementById("calGoalBadge").textContent = tx.goalsShort[user.goal] || tx.goalsShort.muscle;
        document.getElementById("sumKcal").textContent = String(totK);
        document.getElementById("targetKcal").textContent = String(targets.kcal);
        const diff = targets.kcal - totK;
        const remEl = document.getElementById("calRemainingText");
        if (diff >= 0) {
          remEl.textContent = tx.calRemaining(diff);
          remEl.style.color = "var(--primary)";
        } else {
          remEl.textContent = tx.calOver(Math.abs(diff));
          remEl.style.color = "var(--error)";
        }
        const kPct = targets.kcal ? Math.min(100, Math.round((totK / targets.kcal) * 100)) : 0;
        const kBar = document.getElementById("calProgressBar");
        kBar.style.width = kPct + "%";
        kBar.style.background = diff < 0 ? "var(--error)" : "var(--primary)";

        document.getElementById("sumProt").textContent = totP + "g";
        document.getElementById("targetProt").textContent = targets.protein + "g";
        document.getElementById("protProgressBar").style.width = (targets.protein ? Math.min(100, Math.round((totP / targets.protein) * 100)) : 0) + "%";

        document.getElementById("sumCarb").textContent = totC + "g";
        document.getElementById("targetCarb").textContent = targets.carbs + "g";
        document.getElementById("carbProgressBar").style.width = (targets.carbs ? Math.min(100, Math.round((totC / targets.carbs) * 100)) : 0) + "%";

        document.getElementById("sumFat").textContent = totF + "g";
        document.getElementById("targetFat").textContent = targets.fat + "g";
        document.getElementById("fatProgressBar").style.width = (targets.fat ? Math.min(100, Math.round((totF / targets.fat) * 100)) : 0) + "%";

        document.getElementById("calBmrVal").textContent = targets.bmr + " kcal";
        document.getElementById("calTdeeVal").textContent = targets.tdee + " kcal";
        document.getElementById("calAdjVal").textContent = (targets.adjustment > 0 ? "+" : "") + targets.adjustment + " kcal";
        document.getElementById("calAdjVal").style.color = targets.adjustment < 0 ? "var(--warning)" : targets.adjustment > 0 ? "var(--success)" : "var(--foreground)";
        document.getElementById("calWaterVal").textContent = targets.water + " " + tx.literUnit;
        document.getElementById("calFormulaNote").textContent = tx.calFormulaNote(user.days ? user.days.length : 0, targets.activityFactor);
        document.getElementById("calDailyCountBadge").textContent = String(meals.length);

        const clearBtn = document.getElementById("clearMealLogBtn");
        const listEl = document.getElementById("mealLogList");
        const emptyEl = document.getElementById("mealLogEmpty");
        listEl.innerHTML = "";

        if (!meals.length) {
          clearBtn.classList.add("hidden");
          emptyEl.classList.remove("hidden");
          return;
        }
        clearBtn.classList.remove("hidden");
        emptyEl.classList.add("hidden");

        meals.forEach(meal => {
          const preset = { arName: "وجبة", enName: "Meal", arTiming: "", enTiming: "" };
          const card = document.createElement("div");
          card.className = "rounded-xl bg-[var(--background)] border border-[var(--card-border)] p-3 flex items-start gap-3";

          const thumb = document.createElement("div");
          thumb.className = "w-14 h-14 rounded-xl bg-[var(--card)] border border-[var(--border)] overflow-hidden flex items-center justify-center shrink-0 text-xs font-bold text-[var(--primary)]";
          if (meal.photo) {
            const img = document.createElement("img");
            img.src = meal.photo;
            img.alt = "";
            img.className = "w-full h-full object-cover";
            thumb.appendChild(img);
          } else {
            thumb.textContent = "kcal";
          }

          const body = document.createElement("div");
          body.className = "flex-1 min-w-0 space-y-1";
          const title = document.createElement("p");
          title.className = "text-xs font-bold text-[var(--foreground)] truncate";
          title.textContent = (lang() === "en" ? (meal.enName || preset.enName) : (meal.arName || preset.arName));

          const macros = document.createElement("p");
          macros.className = "text-xs text-[var(--muted-foreground)] tabular-nums";
          macros.textContent = `${meal.kcal} kcal • P:${meal.protein}g • C:${meal.carbs}g • F:${meal.fat}g`;

          const tip = document.createElement("p");
          tip.className = "text-xs text-[var(--foreground)] opacity-85 line-clamp-2";
          tip.textContent = (lang() === "en" ? (meal.enTiming || preset.enTiming) : (meal.arTiming || preset.arTiming));

          body.appendChild(title); body.appendChild(macros); body.appendChild(tip);

          const delBtn = document.createElement("button");
          delBtn.type = "button";
          delBtn.className = "px-2 py-1 rounded-lg border border-[var(--border)] text-xs font-semibold text-[var(--error)] hover:opacity-80 cursor-pointer shrink-0";
          delBtn.textContent = tx.deleteMeal;
          delBtn.addEventListener("click", () => {
            user.meals = user.meals.filter(m => m.id !== meal.id);
            saveStore();
            renderCalories();
            showToast(tx.mealDeleted);
          });

          card.appendChild(thumb); card.appendChild(body); card.appendChild(delBtn);
          listEl.appendChild(card);
        });
      }

      document.getElementById("clearMealLogBtn").addEventListener("click", () => {
        const user = getCurrentUser();
        if (!user) return;
        user.meals = [];
        saveStore();
        renderCalories();
        showToast(t().mealDeleted);
      });

      // ===== RENDER EXERCISES LIBRARY =====
      function renderExercisesLibrary() {
        const user = getCurrentUser();
        if (!user) return;
        const chipsWrap = document.getElementById("muscleFilterChips");
        chipsWrap.innerHTML = "";
        MUSCLES.forEach(m => {
          const active = m.key === selectedMuscleKey;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.textContent = lang() === "en" ? m.en : m.ar;
          btn.className = "px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition " +
            (active ? "bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]" : "bg-[var(--background)] text-[var(--foreground)] border-[var(--border)]");
          btn.addEventListener("click", () => { selectedMuscleKey = m.key; renderExercisesLibrary(); });
          chipsWrap.appendChild(btn);
        });

        const query = document.getElementById("exerciseSearchInput").value.trim().toLowerCase();
        const onlyMine = document.getElementById("onlyMyEquipToggle").checked;
        const listEl = document.getElementById("exercisesLibraryList");
        listEl.innerHTML = "";

        const filtered = EXERCISES.filter(ex => {
          if (onlyMine && !isExerciseAvailable(ex, user)) return false;
          if (selectedMuscleKey !== "all" && ex.muscle !== selectedMuscleKey) return false;
          if (query && !(ex.ar + " " + ex.en + " " + getMuscleLabel(ex.muscle)).toLowerCase().includes(query)) return false;
          return true;
        });

        if (!filtered.length) {
          const empty = document.createElement("div");
          empty.className = "rounded-2xl bg-[var(--card)] border border-[var(--border)] p-6 text-center text-xs text-[var(--muted-foreground)]";
          empty.textContent = t().noExMatch;
          listEl.appendChild(empty);
          return;
        }

        filtered.forEach(ex => {
          const disp = getExerciseDisplay(ex);
          const card = document.createElement("div");
          card.className = "rounded-xl bg-[var(--card)] border border-[var(--border)] p-3.5 flex items-center justify-between gap-3";
          const left = document.createElement("div"); left.className = "min-w-0";
          const name = document.createElement("p"); name.className = "text-sm font-semibold text-[var(--foreground)] truncate"; name.textContent = disp.title;
          const sub = document.createElement("p"); sub.className = "text-xs text-[var(--muted-foreground)] mt-0.5 truncate"; sub.textContent = disp.sub + " • " + getMuscleLabel(ex.muscle);
          left.appendChild(name); left.appendChild(sub);
          const badge = document.createElement("span");
          badge.className = "px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--card-border)] text-xs text-[var(--foreground)] shrink-0";
          badge.textContent = getMatchedEquipmentText(ex, user);
          card.classList.add("cursor-pointer", "hover:border-[var(--primary)]", "transition");
          card.addEventListener("click", () => {
            const q = encodeURIComponent(ex.en + " exercise proper form");
            window.open(`https://www.youtube.com/results?search_query=${q}`, "_blank", "noopener,noreferrer");
          });
          card.appendChild(left); card.appendChild(badge);
          listEl.appendChild(card);
        });
      }

      document.getElementById("exerciseSearchInput").addEventListener("input", renderExercisesLibrary);
      document.getElementById("onlyMyEquipToggle").addEventListener("change", renderExercisesLibrary);

      // ===== RENDER PROFILE =====
      function applyGenderButtons(selector, activeGender) {
        document.querySelectorAll(selector).forEach(btn => {
          const g = btn.dataset.regGender || btn.dataset.profGender;
          const active = g === activeGender;
          if (active) {
            btn.classList.add("bg-[var(--primary)]", "text-[var(--primary-foreground)]", "border-[var(--primary)]");
            btn.classList.remove("bg-[var(--background)]", "text-[var(--foreground)]", "border-[var(--border)]");
          } else {
            btn.classList.remove("bg-[var(--primary)]", "text-[var(--primary-foreground)]", "border-[var(--primary)]");
            btn.classList.add("bg-[var(--background)]", "text-[var(--foreground)]", "border-[var(--border)]");
          }
        });
      }

      function renderProfile() {
        const user = getCurrentUser();
        if (!user) return;
        renderAvatarEl(document.getElementById("profileAvatarPreview"), user);
        document.getElementById("profileFullName").textContent = user.firstName + " " + user.lastName;
        document.getElementById("profileIdentifier").textContent = user.identifier;
        const bmi = calcBmi(user.weight, user.height);
        document.getElementById("profileBmiNote").textContent = bmi ? t().bmiNote(bmi, bmiCategory(bmi)) : "";
        const targets = calcNutritionTargets(user);
        document.getElementById("profileCalNote").textContent = t().calNoteLine(targets.kcal, targets.protein, targets.carbs, targets.fat);
        document.getElementById("profFirstName").value = user.firstName;
        document.getElementById("profLastName").value = user.lastName;
        document.getElementById("profAge").value = user.age;
        document.getElementById("profWeight").value = user.weight;
        document.getElementById("profHeight").value = user.height;
        document.getElementById("profGoal").value = user.goal;
        profGender = user.gender === "female" ? "female" : "male";
        profLocation = user.location;
        profEquipment = Array.isArray(user.equipment) ? [...user.equipment] : [];
        profDays = Array.isArray(user.days) ? [...user.days] : [];
        applyGenderButtons(".prof-gender-btn", profGender);
        renderProfileLocControls();
        document.getElementById("accountsCountText").textContent = t().savedCount(store.users.length);
      }

      function renderProfileLocControls() {
        applyLocationButtons(".prof-loc-btn", profLocation);
        document.getElementById("profEquipmentSection").classList.toggle("hidden", profLocation !== "home");
        renderEquipmentChips(document.getElementById("profEquipmentChips"), profEquipment, (key) => {
          profEquipment = profEquipment.includes(key) ? profEquipment.filter(x => x !== key) : [...profEquipment, key];
          renderProfileLocControls();
        });
        renderDayChips(document.getElementById("profDaysChips"), profDays, document.getElementById("profDaysCount"), (key) => {
          profDays = profDays.includes(key) ? profDays.filter(x => x !== key) : [...profDays, key];
          renderProfileLocControls();
        });
      }

      document.querySelectorAll(".prof-gender-btn").forEach(btn => btn.addEventListener("click", () => {
        profGender = btn.dataset.profGender === "female" ? "female" : "male";
        applyGenderButtons(".prof-gender-btn", profGender);
      }));
      document.querySelectorAll(".prof-loc-btn").forEach(btn => btn.addEventListener("click", () => { profLocation = btn.dataset.profLoc; renderProfileLocControls(); }));
      document.getElementById("profileAvatarInput").addEventListener("change", (e) => {
        const user = getCurrentUser();
        const file = e.target.files && e.target.files[0];
        if (!file || !user) return;
        compressImageFile(file, 160, (dataUrl) => {
          user.avatar = dataUrl; saveStore();
          renderAvatarEl(document.getElementById("profileAvatarPreview"), user);
          updateIslandHeader();
          showToast(t().toastAvatar);
        });
      });

      document.getElementById("profileForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const user = getCurrentUser();
        if (!user) return;
        if (profDays.length === 0) { showToast(t().step2Err); return; }
        user.firstName = document.getElementById("profFirstName").value.trim();
        user.lastName = document.getElementById("profLastName").value.trim();
        user.age = Number(document.getElementById("profAge").value) || user.age;
        user.weight = Number(document.getElementById("profWeight").value) || user.weight;
        user.height = Number(document.getElementById("profHeight").value) || user.height;
        user.gender = profGender;
        user.goal = document.getElementById("profGoal").value;
        user.location = profLocation;
        user.equipment = profLocation === "home" ? [...profEquipment] : [];
        user.days = [...profDays];
        user.nutritionTargets = calcNutritionTargets(user);
        saveStore();
        updateIslandHeader();
        renderProfile();
        showToast(t().toastProfSaved);
      });

      // ===== SETTINGS =====
      function renderSettings() {
        const user = getCurrentUser();
        if (!user) return;
        document.getElementById("settingsCustomIdInput").value = user.customId || "";
        const apiInput = document.getElementById("settingsApiKeyInput");
        if (apiInput) apiInput.value = store.settings.apiKey || "";
        const modelSel = document.getElementById("settingsGeminiModelSelect");
        if (modelSel) modelSel.value = store.settings.geminiModel || "auto";
        applyNavStyleButtons();
      }

      document.getElementById("settingsApiKeyForm").addEventListener("submit", (e) => {
        e.preventDefault();
        store.settings.apiKey = document.getElementById("settingsApiKeyInput").value.trim();
        const modelSel = document.getElementById("settingsGeminiModelSelect");
        store.settings.geminiModel = modelSel ? modelSel.value : "auto";
        saveStore();
        showToast(t().apiKeySaved);
      });

      document.getElementById("clearApiKeyBtn").addEventListener("click", () => {
        store.settings.apiKey = "";
        document.getElementById("settingsApiKeyInput").value = "";
        saveStore();
        showToast(t().apiKeyCleared);
      });

      document.getElementById("settingsIdForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const user = getCurrentUser();
        if (!user) return;
        const val = document.getElementById("settingsCustomIdInput").value.trim();
        if (!val) { showToast(t().idEmpty); return; }
        user.customId = val;
        if (user.schedule && user.schedule.requestPayload) user.schedule.requestPayload.userId = val;
        saveStore();
        showToast(t().idSaved);
      });

      document.getElementById("copyIdBtn").addEventListener("click", () => {
        const val = document.getElementById("settingsCustomIdInput").value.trim();
        if (!val) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).then(() => showToast(t().copied)).catch(() => showToast(val));
        } else { showToast(val); }
      });

      document.querySelectorAll(".lang-btn").forEach(btn => btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));
      document.querySelectorAll(".theme-btn").forEach(btn => btn.addEventListener("click", () => setTheme(btn.dataset.themeChoice)));
      document.querySelectorAll(".nav-style-btn").forEach(btn => btn.addEventListener("click", () => setNavStyle(btn.dataset.navStyle)));

      // ===== AI ASSISTANT MODAL =====
      const aiModal = document.getElementById("aiModal");
      const aiMessagesList = document.getElementById("aiMessagesList");

      function renderAiQuickChips() {
        const wrap = document.getElementById("aiQuickChips");
        wrap.innerHTML = "";
        t().aiQuick.forEach(prompt => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "px-3 py-1.5 rounded-full bg-[var(--background)] border border-[var(--border)] text-xs font-medium text-[var(--foreground)] whitespace-nowrap shrink-0 hover:border-[var(--primary)] cursor-pointer";
          btn.textContent = prompt;
          btn.addEventListener("click", () => sendAiMessage(prompt));
          wrap.appendChild(btn);
        });
      }

      function renderAiMessages() {
        const user = getCurrentUser();
        if (!user) return;
        if (!Array.isArray(user.chatHistory) || !user.chatHistory.length) {
          user.chatHistory = [{ role: "ai", text: t().aiWelcome(user.firstName) }];
        }
        aiMessagesList.innerHTML = "";
        user.chatHistory.forEach(msg => {
          const row = document.createElement("div");
          row.className = "flex " + (msg.role === "user" ? "justify-end" : "justify-start");
          const bubble = document.createElement("div");
          bubble.className = "max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed " +
            (msg.role === "user"
              ? "bg-[var(--primary)] text-[var(--primary-foreground)] rounded-be-sm"
              : "bg-[var(--background)] border border-[var(--card-border)] text-[var(--foreground)] rounded-bs-sm");
          bubble.textContent = msg.text;
          row.appendChild(bubble);
          aiMessagesList.appendChild(row);
        });
        aiMessagesList.scrollTop = aiMessagesList.scrollHeight;
      }

      async function sendAiMessage(text) {
        const user = getCurrentUser();
        const clean = (text || "").trim();
        if (!user || !clean) return;
        if (!Array.isArray(user.chatHistory)) user.chatHistory = [];
        user.chatHistory.push({ role: "user", text: clean });
        renderAiMessages();
        document.getElementById("aiChatInput").value = "";

        const typingRow = document.createElement("div");
        typingRow.className = "flex justify-start";
        typingRow.innerHTML = '<div class="px-3.5 py-2.5 rounded-2xl bg-[var(--background)] border border-[var(--card-border)] text-xs text-[var(--muted-foreground)]">...</div>';
        aiMessagesList.appendChild(typingRow);
        aiMessagesList.scrollTop = aiMessagesList.scrollHeight;

        const reply = await mockApi.askAiCoach(user, clean);
        typingRow.remove();
        user.chatHistory.push({ role: "ai", text: reply });
        saveStore();
        renderAiMessages();
      }

      document.getElementById("aiFabBtn").addEventListener("click", () => {
        setIslandOpen(false);
        renderAiQuickChips();
        renderAiMessages();
        aiModal.classList.remove("hidden");
      });
      document.getElementById("closeAiBtn").addEventListener("click", () => aiModal.classList.add("hidden"));
      aiModal.addEventListener("click", (e) => { if (e.target === aiModal) aiModal.classList.add("hidden"); });
      document.getElementById("aiChatForm").addEventListener("submit", (e) => {
        e.preventDefault();
        sendAiMessage(document.getElementById("aiChatInput").value);
      });

      // ===== SCHEDULE BUILDER MODAL =====
      const builderModal = document.getElementById("builderModal");
      const builderModeAiBtn = document.getElementById("builderModeAiBtn");
      const builderModeManualBtn = document.getElementById("builderModeManualBtn");
      const builderAiPanel = document.getElementById("builderAiPanel");
      const builderManualPanel = document.getElementById("builderManualPanel");
      const builderLoading = document.getElementById("builderLoading");
      const builderActions = document.getElementById("builderActions");

      function openBuilderModal() {
        const user = getCurrentUser();
        if (!user) return;
        const tx = t();
        const sep = lang() === "en" ? ", " : "، ";
        const summaryList = document.getElementById("builderAiSummaryList");
        summaryList.innerHTML = "";
        const recSplit = getSplitInfo(mockApi.recommendSplitId(user));
        [
          tx.sumDays(user.days.length, user.days.map(k => getDayLabel(k)).join(sep)),
          user.location === "gym" ? tx.sumLocGym : tx.sumLocHome((user.equipment || []).length ? user.equipment.map(getEquipLabel).join(sep) : tx.bodyweight),
          tx.sumStats(user.age, user.weight, user.height),
          tx.sumGoal(tx.goals[user.goal]),
          tx.sumRec(recSplit.name)
        ].forEach(line => {
          const li = document.createElement("li"); li.textContent = line; summaryList.appendChild(li);
        });
        setBuilderMode("ai");
        builderLoading.classList.add("hidden");
        builderActions.classList.remove("hidden");
        builderModal.classList.remove("hidden");
      }

      function closeBuilderModal() { builderModal.classList.add("hidden"); }

      function setBuilderMode(mode) {
        builderMode = mode;
        const isAi = mode === "ai";
        builderAiPanel.classList.toggle("hidden", !isAi);
        builderManualPanel.classList.toggle("hidden", isAi);
        if (isAi) {
          builderModeAiBtn.classList.add("bg-[var(--card)]", "text-[var(--foreground)]", "shadow-sm");
          builderModeAiBtn.classList.remove("text-[var(--muted-foreground)]");
          builderModeManualBtn.classList.remove("bg-[var(--card)]", "text-[var(--foreground)]", "shadow-sm");
          builderModeManualBtn.classList.add("text-[var(--muted-foreground)]");
        } else {
          builderModeManualBtn.classList.add("bg-[var(--card)]", "text-[var(--foreground)]", "shadow-sm");
          builderModeManualBtn.classList.remove("text-[var(--muted-foreground)]");
          builderModeAiBtn.classList.remove("bg-[var(--card)]", "text-[var(--foreground)]", "shadow-sm");
          builderModeAiBtn.classList.add("text-[var(--muted-foreground)]");
          renderManualSplitGrid();
        }
      }

      function renderManualSplitGrid() {
        const grid = document.getElementById("manualSplitGrid");
        grid.innerHTML = "";
        SPLITS.forEach(sp => {
          const info = getSplitInfo(sp.id);
          const active = sp.id === selectedManualSplit;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "w-full p-3 rounded-xl border transition cursor-pointer " + (lang() === "en" ? "text-left " : "text-right ") +
            (active ? "bg-[var(--background)] border-[var(--primary)]" : "bg-[var(--background)] border-[var(--card-border)] hover:border-[var(--border)]");
          const title = document.createElement("p"); title.className = "text-sm font-bold " + (active ? "text-[var(--primary)]" : "text-[var(--foreground)]"); title.textContent = info.name;
          const sub = document.createElement("p"); sub.className = "text-xs text-[var(--muted-foreground)] mt-0.5"; sub.textContent = info.sub;
          btn.appendChild(title); btn.appendChild(sub);
          btn.addEventListener("click", () => { selectedManualSplit = sp.id; renderManualSplitGrid(); });
          grid.appendChild(btn);
        });
      }

      document.getElementById("openBuilderBtn").addEventListener("click", openBuilderModal);
      document.getElementById("scheduleEmptyCreateBtn").addEventListener("click", openBuilderModal);
      document.getElementById("regenerateScheduleBtn").addEventListener("click", openBuilderModal);
      document.getElementById("closeBuilderBtn").addEventListener("click", closeBuilderModal);
      builderModal.addEventListener("click", (e) => { if (e.target === builderModal) closeBuilderModal(); });
      builderModeAiBtn.addEventListener("click", () => setBuilderMode("ai"));
      builderModeManualBtn.addEventListener("click", () => setBuilderMode("manual"));

      document.getElementById("generateScheduleBtn").addEventListener("click", async () => {
        const user = getCurrentUser();
        if (!user) return;
        builderAiPanel.classList.add("hidden"); builderManualPanel.classList.add("hidden");
        builderActions.classList.add("hidden"); builderLoading.classList.remove("hidden");
        const result = await mockApi.generateSchedule(user, builderMode, selectedManualSplit);
        user.schedule = result;
        saveStore();
        const firstTrainDay = DAYS.find(d => user.days.includes(d.key));
        if (firstTrainDay) selectedScheduleDayKey = firstTrainDay.key;
        closeBuilderModal();
        switchAppTab("schedule");
        showToast(t().toastPlanDone(getSplitInfo(result.splitId).name));
      });


      // ===== SCROLL WHEEL DOCK LOGIC (Feature 1) =====
      const scrollDockTrack = document.getElementById("scrollDockTrack");
      let dockScrollTimer = null;
      let isDockProgrammatic = false;

      function centerDockItem(tab) {
        if (!scrollDockTrack) return;
        const btn = scrollDockTrack.querySelector(`.scroll-dock-item[data-nav="${tab}"]`);
        if (!btn) return;
        isDockProgrammatic = true;
        const targetLeft = btn.offsetLeft - (scrollDockTrack.clientWidth / 2) + (btn.offsetWidth / 2);
        scrollDockTrack.scrollTo({ left: targetLeft, behavior: "smooth" });
        setTimeout(() => { isDockProgrammatic = false; }, 380);
      }

      if (scrollDockTrack) {
        scrollDockTrack.addEventListener("scroll", () => {
          if (isDockProgrammatic) return;
          clearTimeout(dockScrollTimer);
          dockScrollTimer = setTimeout(() => {
            const center = scrollDockTrack.scrollLeft + (scrollDockTrack.clientWidth / 2);
            let closest = null;
            let minDist = Infinity;
            scrollDockTrack.querySelectorAll(".scroll-dock-item").forEach(btn => {
              const btnCenter = btn.offsetLeft + (btn.offsetWidth / 2);
              const dist = Math.abs(btnCenter - center);
              if (dist < minDist) {
                minDist = dist;
                closest = btn;
              }
            });
            if (closest && closest.dataset.nav && closest.dataset.nav !== currentTab) {
              switchAppTab(closest.dataset.nav);
            }
          }, 140);
        }, { passive: true });
      }

      const origSyncNavButtons = syncNavButtons;
      syncNavButtons = function (tab) {
        origSyncNavButtons(tab);
        centerDockItem(tab);
      };

      // ===== SEASONAL & HOLIDAY ENGINE (Feature 4) =====
      function getCurrentSeasonTheme() {
        const now = new Date();
        const m = now.getMonth() + 1;
        const d = now.getDate();

        // Hijri detection via Intl
        let hMonth = 0, hDay = 0;
        try {
          const parts = new Intl.DateTimeFormat("en-u-ca-islamic", { month: "numeric", day: "numeric" }).formatToParts(now);
          parts.forEach(p => {
            if (p.type === "month") hMonth = Number(p.value);
            if (p.type === "day") hDay = Number(p.value);
          });
        } catch (_) {}

        if (hMonth === 9) {
          return { icon: "🌙", arTitle: "رمضان كريم", enTitle: "Ramadan Kareem", arSub: "كل عام وأنتم بخير — تمرين ذكي وتغذية متوازنة", enSub: "Wishing you a blessed Ramadan", badge: "رمضان", particle: "✨", bg: "rgba(245,158,11,0.12)", border: "rgba(245,158,11,0.38)" };
        }
        if (hMonth === 10 && hDay >= 1 && hDay <= 4) {
          return { icon: "🎉", arTitle: "عيد فطر مبارك", enTitle: "Eid Al-Fitr Mubarak", arSub: "عساكم من عواده — استمتع بالعيد", enSub: "Happy Eid Al-Fitr!", badge: "عيد الفطر", particle: "🎊", bg: "rgba(16,185,129,0.12)", border: "rgba(16,185,129,0.38)" };
        }
        if (hMonth === 12 && hDay >= 10 && hDay <= 14) {
          return { icon: "🐑", arTitle: "عيد أضحى مبارك", enTitle: "Eid Al-Adha Mubarak", arSub: "تقبل الله طاعتكم وكل عام وأنتم بخير", enSub: "Happy Eid Al-Adha!", badge: "عيد الأضحى", particle: "✨", bg: "rgba(20,184,166,0.12)", border: "rgba(20,184,166,0.38)" };
        }
        if ((m === 12 && d >= 20) || (m === 1 && d <= 10)) {
          return { icon: "🎄", arTitle: "أجواء الكريسماس ورأس السنة", enTitle: "Christmas & New Year", arSub: "سنة جديدة سعيدة — كمّل هدفك بكل حماس", enSub: "Happy Holidays & New Year!", badge: "New Year", particle: "❄️", bg: "rgba(220,38,38,0.10)", border: "rgba(220,38,38,0.34)" };
        }
        if (m === 10 && d >= 25) {
          return { icon: "🎃", arTitle: "أجواء الهالوين", enTitle: "Halloween Vibes", arSub: "تمرين وحش النهاردة", enSub: "Spooky gains season", badge: "Halloween", particle: "🍂", bg: "rgba(249,115,22,0.12)", border: "rgba(249,115,22,0.35)" };
        }
        if (m === 12 || m === 1 || m === 2) {
          return { icon: "❄️", arTitle: "أجواء الشتاء", enTitle: "Winter Season", arSub: "وقت البناء والالتزام الدافئ", enSub: "Winter bulk & discipline", badge: "شتاء", particle: "❄️", bg: "rgba(56,189,248,0.10)", border: "rgba(56,189,248,0.32)" };
        }
        if (m >= 3 && m <= 5) {
          return { icon: "🌸", arTitle: "أجواء الربيع", enTitle: "Spring Season", arSub: "نشاط وتجديد وحيوية", enSub: "Fresh energy & movement", badge: "ربيع", particle: "🌸", bg: "rgba(236,72,153,0.09)", border: "rgba(236,72,153,0.30)" };
        }
        if (m >= 6 && m <= 8) {
          return { icon: "☀️", arTitle: "أجواء الصيف", enTitle: "Summer Season", arSub: "اشرب مية كويس وخليك جاهز", enSub: "Stay hydrated & strong", badge: "صيف", particle: "☀️", bg: "rgba(234,179,8,0.10)", border: "rgba(234,179,8,0.32)" };
        }
        return { icon: "🍁", arTitle: "أجواء الخريف", enTitle: "Autumn Season", arSub: "استمرارية وثبات في التمرين", enSub: "Steady consistency", badge: "خريف", particle: "🍁", bg: "rgba(217,119,6,0.10)", border: "rgba(217,119,6,0.32)" };
      }

      function applySeasonalEffects() {
        const layer = document.getElementById("seasonalLayer");
        const banner = document.getElementById("seasonalBanner");
        const toggle = document.getElementById("seasonalToggle");
        const enabled = store.settings.seasonalEffects !== false;
        if (toggle) toggle.checked = enabled;

        if (!enabled) {
          if (layer) layer.innerHTML = "";
          if (banner) banner.classList.add("hidden");
          return;
        }

        const theme = getCurrentSeasonTheme();
        const isEn = lang() === "en";
        if (banner) {
          banner.classList.remove("hidden");
          banner.style.background = theme.bg;
          banner.style.borderColor = theme.border;
          document.getElementById("seasonalIcon").textContent = theme.icon;
          document.getElementById("seasonalTitle").textContent = isEn ? theme.enTitle : theme.arTitle;
          document.getElementById("seasonalSub").textContent = isEn ? theme.enSub : theme.arSub;
          const badge = document.getElementById("seasonalBadge");
          badge.textContent = theme.badge;
          badge.style.background = theme.border;
          badge.style.color = "var(--foreground)";
        }

        if (layer) {
          layer.innerHTML = "";
          for (let i = 0; i < 10; i++) {
            const sp = document.createElement("span");
            sp.className = "season-particle";
            sp.textContent = theme.particle;
            sp.style.left = (Math.random() * 94 + 2) + "%";
            sp.style.fontSize = (12 + Math.random() * 10) + "px";
            sp.style.animationDuration = (9 + Math.random() * 8) + "s";
            sp.style.animationDelay = (-Math.random() * 10) + "s";
            layer.appendChild(sp);
          }
        }
      }

      const seasonalToggleEl = document.getElementById("seasonalToggle");
      if (seasonalToggleEl) {
        seasonalToggleEl.addEventListener("change", (e) => {
          store.settings.seasonalEffects = e.target.checked;
          saveStore();
          applySeasonalEffects();
        });
      }

      // Trigger seasonal effects on init
      applySeasonalEffects();

      // ===== INIT =====
      switchAuthTab("login");
      applyLanguage();
      if (getCurrentUser()) {
        enterApp("home");
      } else {
        authScreen.classList.remove("hidden");
        appShell.classList.add("hidden");
        animateCodeTypingInSection(authScreen);
      }
    })();
