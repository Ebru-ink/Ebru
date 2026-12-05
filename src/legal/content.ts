/** The words of the privacy, terms and account deletion pages, in both languages. Facts here must match the product. */

export type Lang = 'en' | 'ar';
export type Doc = 'privacy' | 'terms' | 'delete-account';

export interface Section {
  title: string;
  body: string[];
  list?: string[];
}

export interface Page {
  name: string;
  title: string;
  lead: string;
  sections: Section[];
}

export const UPDATED = '2026-12-03';

interface Words {
  switch: string;
  home: string;
  updated: string;
  done: string;
  doneLine: string;
  openSettings: string;
  pages: Record<Doc, Page>;
}

export const WORDS: Record<Lang, Words> = {
  en: {
    switch: 'العربية',
    home: 'ebru, the website',
    updated: 'Last updated',
    done: 'Your account is deleted.',
    doneLine: 'Your sign-in, your name, your email and the rest listed below are gone. Thank you for trying ebru.',
    openSettings: 'Open your settings in ebru',
    pages: {
      privacy: {
        name: 'Privacy',
        title: 'What ebru keeps, and why.',
        lead: 'ebru is a board for student teams. It keeps only what the board needs to work, never sells it, and never shows ads.',
        sections: [
          {
            title: 'What we keep',
            body: [],
            list: [
              'Your account: your email, your name and your language. You sign in with a code sent to your email, or with Google.',
              'Your place in a team: the name and colour the team sees, the skills you can do, lead or want to learn, and the hours you have each week.',
              'Your team’s work: tasks, notes, dates, the proof you hand in (links, notes and files), decisions, the rubric and a log of changes.',
              'Your chats with Kalem, the AI in ebru, and the changes it prepared for you.',
              'If you ask to try ebru: your name, email, school, team and what you wrote.',
              'Error reports: when something breaks, the page sends what failed with your account and project IDs only, never your name or email.',
            ],
          },
          {
            title: 'Why',
            body: ['To run the board for your team, to let Kalem answer from your team’s own work, to send the emails ebru needs (sign-in codes and invitations), and to find and fix errors. Nothing is used for advertising or sold.'],
          },
          {
            title: 'Who sees it',
            body: ['Your team sees your team’s work and the people in it. ebru’s admins can see accounts and access requests to run the service. Nobody else.'],
          },
          {
            title: 'Where it is kept, and who helps us',
            body: [],
            list: [
              'Enzonic Cloud: the application server runs in France. Accounts and database data are stored in the United States.',
              'Rapidfile Upload API: private files attached to projects. Resend: transactional email such as sign-in codes and invitations.',
              'An AI provider: when you ask Kalem something, your question and the part of your team’s board it needs go to the model that answers. If you add your own provider in your settings, they go to that provider, under its terms. Your own key is stored encrypted and only ebru’s functions can read it.',
              'Sentry: error reports, with IDs only.',
              'Google: only if you choose to sign in with Google.',
            ],
          },
          {
            title: 'Cookies and storage',
            body: ['ebru uses one sign-in cookie on its own domain to keep you signed in, and your browser’s storage to remember your language. No tracking or advertising cookies.'],
          },
          {
            title: 'How long we keep it',
            body: ['As long as your account exists. When you delete it, your account data goes at once, as described on the account deletion page. Any copies in the hosting provider’s backups expire on its own schedule.'],
          },
          {
            title: 'Your choices',
            body: ['You can change your name, language and AI in your settings, leave a team at any time, and delete your account from your settings. You can also ask what we keep about you.'],
          },
          {
            title: 'Children',
            body: ['ebru is made for university students. It is not meant for children under 13.'],
          },
          {
            title: 'Changes',
            body: ['When this page changes in a way that matters, the date above changes.'],
          },
        ],
      },
      terms: {
        name: 'Terms',
        title: 'The rules for using ebru.',
        lead: 'ebru began as a student project. These terms are short on purpose. Using ebru means you accept them.',
        sections: [
          {
            title: 'Who can use ebru',
            body: ['ebru opens by invitation. You need an invitation from a team or from ebru, and you are responsible for what happens under your account.'],
          },
          {
            title: 'Your work stays yours',
            body: ['What you and your team put on the board belongs to you. You let ebru store it and show it to your team so the board works. You only add work you have the right to share.'],
          },
          {
            title: 'Fair use',
            body: [],
            list: [
              'No unlawful, hateful or harmful content, and nothing that breaks someone else’s rights.',
              'No attempts to reach other teams’ data, to get around limits, or to overload the service.',
              'Kalem has fair-use limits per person and per project, so one team never uses up the service for everyone.',
            ],
          },
          {
            title: 'Kalem’s answers',
            body: ['Kalem suggests; people decide. It can be wrong, so check what it says before relying on it. Nothing it prepares changes the board until you confirm it. ebru never marks a person: a teacher gives the mark.'],
          },
          {
            title: 'The service',
            body: ['We work to keep ebru available and your work safe, but it is offered as it is, without a guarantee that it will always be available or free of errors. We may change or stop features, and we will say so in the app first when it affects your work.'],
          },
          {
            title: 'Ending',
            body: ['You can delete your account at any time. We may close an account that breaks these terms.'],
          },
          {
            title: 'Changes',
            body: ['When these terms change in a way that matters, the date above changes.'],
          },
        ],
      },
      'delete-account': {
        name: 'Delete your account',
        title: 'Delete your ebru account.',
        lead: 'You can delete your account yourself, at any time, in the app or on the web. It takes effect at once and cannot be undone.',
        sections: [
          {
            title: 'How',
            body: [],
            list: [
              'In ebru, on any device or on the web, open your settings.',
              'Go to “Delete your account” at the bottom and press “Delete my account”.',
              'Type your account’s email to confirm, then press “Delete for good”.',
            ],
          },
          {
            title: 'Without the app',
            body: ['Open ebru in any browser, sign in with the code sent to your email, and follow the same steps. Signing in with your email shows us the account is yours.'],
          },
          {
            title: 'What is deleted',
            body: [],
            list: [
              'Your sign-in, name, email, language and settings.',
              'Your own AI provider and its key, and your chats with Kalem.',
              'Your requests to try ebru.',
              'Projects only you belong to, with all their tasks, proof, files and history.',
            ],
          },
          {
            title: 'What stays with your team',
            body: ['In projects you share, the tasks you did and the proof you handed in are part of your team’s work, so they stay with the team. Your name is taken off them; they show as “Former member”.'],
          },
          {
            title: 'Before you delete',
            body: ['If you are the only owner of a team with other people in it, make someone else an owner first. ebru tells you which team when you try.'],
          },
        ],
      },
    },
  },
  ar: {
    switch: 'English',
    home: 'موقع ebru',
    updated: 'آخر تحديث',
    done: 'تم حذف حسابك.',
    doneLine: 'حُذف دخولك واسمك وبريدك وبقية ما هو مذكور أدناه. شكرًا لتجربتك ebru.',
    openSettings: 'افتح إعداداتك في ebru',
    pages: {
      privacy: {
        name: 'الخصوصية',
        title: 'ما يحفظه ebru، ولماذا.',
        lead: 'ebru لوحة لفرق الطلاب. يحفظ فقط ما تحتاجه اللوحة لتعمل، ولا يبيعه أبدًا، ولا يعرض إعلانات.',
        sections: [
          {
            title: 'ما نحفظه',
            body: [],
            list: [
              'حسابك: بريدك واسمك ولغتك. تدخل برمز يصل إلى بريدك، أو بحساب Google.',
              'مكانك في الفريق: الاسم واللون الذي يراه فريقك، والمهارات التي تجيدها أو تقودها أو تريد تعلّمها، وساعاتك المتاحة كل أسبوع.',
              'عمل فريقك: المهام والملاحظات والمواعيد والإثباتات التي تسلّمها (روابط وملاحظات وملفات) والقرارات ومعايير التقييم وسجل التغييرات.',
              'محادثاتك مع قلم، الذكاء الاصطناعي في ebru، والتغييرات التي جهّزها لك.',
              'إن طلبت تجربة ebru: اسمك وبريدك وجامعتك وفريقك وما كتبته.',
              'تقارير الأخطاء: عندما يتعطل شيء، ترسل الصفحة ما فشل مع معرّف حسابك ومشروعك فقط، وليس اسمك أو بريدك.',
            ],
          },
          {
            title: 'لماذا',
            body: ['لتشغيل اللوحة لفريقك، وليجيب قلم من عمل فريقك نفسه، ولإرسال الرسائل التي يحتاجها ebru (رموز الدخول والدعوات)، ولاكتشاف الأخطاء وإصلاحها. لا يُستخدم شيء للإعلانات ولا يُباع.'],
          },
          {
            title: 'من يراه',
            body: ['يرى فريقك عمل الفريق والأشخاص فيه. ويرى مشرفو ebru الحسابات وطلبات التجربة لتشغيل الخدمة. ولا أحد غيرهم.'],
          },
          {
            title: 'أين يُحفظ، ومن يساعدنا',
            body: [],
            list: [
              'Enzonic Cloud: يعمل خادم التطبيق في فرنسا، وتُحفظ الحسابات وبيانات قاعدة البيانات في الولايات المتحدة.',
              'Rapidfile Upload API للملفات الخاصة المُرفقة بالمشاريع. وResend للرسائل اللازمة للخدمة، مثل رموز الدخول والدعوات.',
              'مزوّد ذكاء اصطناعي: حين تسأل قلم، يذهب سؤالك والجزء الذي يحتاجه من لوحة فريقك إلى النموذج الذي يجيب. وإن أضفت مزوّدك الخاص في إعداداتك، يذهب إليه وفق شروطه. ويُحفظ مفتاحك مشفّرًا ولا تقرؤه إلا وظائف ebru.',
              'Sentry: تقارير الأخطاء، بالمعرّفات فقط.',
              'Google: فقط إن اخترت الدخول بحساب Google.',
            ],
          },
          {
            title: 'ملفات تعريف الارتباط والتخزين',
            body: ['يستخدم ebru ملف دخول واحدًا على نطاقه ليبقيك مسجّلًا، وتخزين متصفحك ليتذكر لغتك. لا ملفات تتبّع ولا إعلانات.'],
          },
          {
            title: 'مدة الحفظ',
            body: ['ما دام حسابك موجودًا. وحين تحذفه تُحذف بياناته فورًا كما في صفحة حذف الحساب. وأي نسخ في النسخ الاحتياطية لدى مزوّد الاستضافة تنتهي وفق جدوله.'],
          },
          {
            title: 'اختياراتك',
            body: ['يمكنك تغيير اسمك ولغتك والذكاء الاصطناعي من إعداداتك، ومغادرة أي فريق في أي وقت، وحذف حسابك من إعداداتك. ويمكنك أن تسأل عما نحفظه عنك.'],
          },
          {
            title: 'الأطفال',
            body: ['صُمّم ebru لطلاب الجامعات، وليس للأطفال دون 13 عامًا.'],
          },
          {
            title: 'التغييرات',
            body: ['حين تتغير هذه الصفحة تغييرًا مهمًا، يتغير التاريخ أعلاه.'],
          },
        ],
      },
      terms: {
        name: 'الشروط',
        title: 'قواعد استخدام ebru.',
        lead: 'بدأ ebru مشروعًا طلابيًا، وهذه الشروط قصيرة عن قصد. استخدامك ebru يعني قبولك لها.',
        sections: [
          {
            title: 'من يستخدم ebru',
            body: ['الدخول إلى ebru بالدعوة. تحتاج دعوة من فريق أو من ebru، وأنت مسؤول عما يحدث باسم حسابك.'],
          },
          {
            title: 'عملك ملكك',
            body: ['ما تضعه أنت وفريقك على اللوحة ملك لكم. وتسمح لـ ebru بحفظه وعرضه على فريقك لتعمل اللوحة. ولا تضف إلا عملًا يحق لك مشاركته.'],
          },
          {
            title: 'الاستخدام العادل',
            body: [],
            list: [
              'لا محتوى مخالفًا للقانون أو مسيئًا أو ضارًا، ولا ما يمس حقوق الآخرين.',
              'لا محاولات للوصول إلى بيانات فرق أخرى، أو للالتفاف على الحدود، أو لإثقال الخدمة.',
              'لقلم حدود استخدام عادل لكل شخص ولكل مشروع، حتى لا يستهلك فريق واحد الخدمة على الجميع.',
            ],
          },
          {
            title: 'إجابات قلم',
            body: ['قلم يقترح، والناس يقررون. قد يخطئ، فتحقق مما يقوله قبل الاعتماد عليه. ولا يغيّر شيء مما يجهّزه اللوحة حتى تؤكده. ولا يمنح ebru أحدًا درجة: المعلم هو من يمنحها.'],
          },
          {
            title: 'الخدمة',
            body: ['نعمل لإبقاء ebru متاحًا وعملك آمنًا، لكنه يُقدَّم كما هو، دون ضمان أن يكون متاحًا دائمًا أو خاليًا من الأخطاء. وقد نغيّر مزايا أو نوقفها، وسنقول ذلك في التطبيق أولًا إن مس عملك.'],
          },
          {
            title: 'الإنهاء',
            body: ['يمكنك حذف حسابك في أي وقت. وقد نغلق حسابًا يخالف هذه الشروط.'],
          },
          {
            title: 'التغييرات',
            body: ['حين تتغير هذه الشروط تغييرًا مهمًا، يتغير التاريخ أعلاه.'],
          },
        ],
      },
      'delete-account': {
        name: 'حذف الحساب',
        title: 'احذف حسابك في ebru.',
        lead: 'يمكنك حذف حسابك بنفسك في أي وقت، من التطبيق أو من الويب. يسري الحذف فورًا ولا يمكن التراجع عنه.',
        sections: [
          {
            title: 'الطريقة',
            body: [],
            list: [
              'في ebru، على أي جهاز أو على الويب، افتح إعداداتك.',
              'انزل إلى «احذف حسابك» واضغط «احذف حسابي».',
              'اكتب بريد حسابك للتأكيد، ثم اضغط «احذف نهائيًا».',
            ],
          },
          {
            title: 'دون التطبيق',
            body: ['افتح ebru في أي متصفح، وادخل بالرمز الذي يصل إلى بريدك، واتبع الخطوات نفسها. دخولك ببريدك يثبت أن الحساب حسابك.'],
          },
          {
            title: 'ما يُحذف',
            body: [],
            list: [
              'دخولك واسمك وبريدك ولغتك وإعداداتك.',
              'مزوّد الذكاء الاصطناعي الخاص بك ومفتاحه، ومحادثاتك مع قلم.',
              'طلباتك لتجربة ebru.',
              'المشاريع التي أنت وحدك فيها، بكل مهامها وإثباتاتها وملفاتها وسجلها.',
            ],
          },
          {
            title: 'ما يبقى مع فريقك',
            body: ['في المشاريع المشتركة، المهام التي أنجزتها والإثباتات التي سلّمتها جزء من عمل فريقك، فتبقى معه. ويُزال اسمك عنها لتظهر باسم «عضو سابق».'],
          },
          {
            title: 'قبل الحذف',
            body: ['إن كنت المالك الوحيد لفريق فيه أشخاص آخرون، فاجعل شخصًا آخر مالكًا أولًا. وسيخبرك ebru بالفريق حين تحاول.'],
          },
        ],
      },
    },
  },
};
