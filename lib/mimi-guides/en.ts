import type { GuideContent, Shot, Step } from './types';

const PLUS: Shot = {
  src: 's01',
  alt: 'The Shortcuts app, “All Shortcuts” list with the plus button at the bottom',
  rings: [[165, 771, 71, 71]],
};

const DESCRIBE: Shot = {
  src: 'sms-desc',
  alt: 'The “Describe a Shortcut” screen with the “Edit” button in the top-right corner',
  rings: [[321, 61, 67, 47]],
};

const DESCRIBE_TIP =
  'If the “Describe a Shortcut” screen opens first, tap “Edit” in the top-right corner to get to the usual editor.';

const openShortcuts = (where: string): Step => ({
  title: 'Open the Shortcuts app and tap “+”',
  body: [
    `Shortcuts is an Apple app that is already on your iPhone. You can also open it from Mimi: in Settings go to ${where} and tap “Open the Shortcuts App”.`,
  ],
  tip: DESCRIBE_TIP,
  shots: [PLUS, DESCRIBE],
});

/** The “Notification” trigger with a filter — the same in three shortcuts. */
const triggerSteps = (filter: string, last: Shot[], first?: Partial<Record<'block', Shot>>): Step[] => [
  {
    title: 'Find the “Notification” trigger',
    body: [
      'Tap the “Search” field and choose the “Automation” category.',
      'Scroll down to “Apps” and tap “Notification”.',
    ],
    shots: [
      {
        src: 'trig-1',
        alt: 'Action search with categories, the first one is “Automation”',
        rings: [[17, 136, 142, 44]],
      },
      {
        src: 'trig-lista',
        alt: 'The list of triggers scrolled to “Apps”, with “Notification” at the bottom',
        rings: [[19, 581, 364, 64]],
      },
    ],
  },
  {
    title: 'Choose the Mimi app',
    body: [
      'The block “When I receive a notification from” appears at the top of the shortcut. Tap “App” in it.',
      'Type “Mimi” in the search field at the bottom and choose it from the list.',
    ],
    tip: 'Can’t see the block? Scroll to the very top — a trigger always lands at the beginning.',
    shots: [
      first?.block ?? {
        src: 'trig-blok',
        alt: 'The block “When I receive a notification from” with an empty “App” field',
        rings: [[79, 217, 52, 32]],
      },
      {
        src: 'trig-mimi',
        alt: 'The list of apps after typing “Mimi”',
        rings: [[8, 133, 386, 42]],
      },
    ],
  },
  {
    title: `Add the filter “${filter}”`,
    body: [
      'Tap “Add Filter”. A row “Title contains” appears with a second, pale “Title” field.',
      `Tap the pale field, type “${filter}” and confirm with the ✓ key.`,
    ],
    tip: 'The filter is required. Without it the shortcut would run after every notification from Mimi, alarms included. There must be no space at the end of the text, and the keyboard tends to add one after a suggestion.',
    shots: last,
  },
];

const FILTER_ADD: Shot = {
  src: 'trig-app-ok',
  alt: 'The trigger block with Mimi selected and the “Add Filter” button',
  rings: [[27, 228, 108, 32]],
};
const FILTER_FIELD: Shot = {
  src: 'trig-filtr',
  alt: 'The row “Title contains” with an empty field',
  rings: [[173, 270, 54, 32]],
};

const LEAVE = 'The shortcut saves itself. Leave with the arrow in the top-left corner.';
const ALLOW =
  'iOS asks for permission once on the iPhone. Choose “Always Allow” — otherwise it will ask again while you drive.';

const content: GuideContent = {
  ui: {
    back: 'Mimi',
    backToList: 'All shortcuts',
    requirementsTitle: 'What you need',
    copyTitle: 'Text to enter',
    copyNote:
      'Copy it instead of typing. It has to match letter for letter, and keyboard suggestions add an invisible space at the end that stops the shortcut from starting.',
    copyButton: 'Copy',
    copied: 'Copied',
    problemsTitle: 'If something doesn’t work',
    otherTitle: 'Other shortcuts',
    helpTitle: 'Something doesn’t match?',
    helpBody: 'Tell us which step and attach a screenshot from Shortcuts. We reply within one business day.',
    helpButton: 'Write to us',
    zoom: 'Enlarge screenshot',
    tipLabel: 'Note',
    screensNote: 'Screenshots are from iOS 27.2. Tap one to enlarge it.',
    olderLink: 'My system is older than iOS 27',
  },
  hub: {
    metaTitle: 'Mimi shortcuts — step-by-step guides with screenshots',
    metaDescription:
      'How to set up sending texts, reading messages and calling with Mimi in the Shortcuts app. Step-by-step guides with a screenshot of every screen.',
    eyebrow: 'Guides',
    title: 'Mimi shortcuts, step by step',
    lead: 'iOS doesn’t let apps send or read texts by themselves, or call without asking. A shortcut you create once in the Shortcuts app can. The guides show every screen on the way and the exact place to tap.',
    before: {
      title: 'Before you start',
      items: [
        {
          title: 'Check your iOS version',
          body: 'iPhone Settings → “General” → “About”. The main steps are for iOS 27. At the end of each guide you’ll find what is different on an older system.',
        },
        {
          title: 'Update Mimi',
          body: 'You need version 1.4 or later. If Shortcuts doesn’t show Mimi’s actions, open Mimi once and come back.',
        },
        {
          title: 'Mind the names',
          body: 'Shortcut names and filters have to match letter for letter. They depend on the language set in Mimi — the ones here are for English, Ukrainian and Czech.',
        },
        {
          title: 'Do it while parked',
          body: 'The first run of a shortcut needs your permission on the iPhone screen.',
        },
      ],
    },
    listTitle: 'Choose a shortcut',
    names: {
      title: 'Mimi in Ukrainian or Czech',
      intro: 'Shortcut names and filters are the same as in English. Only the names of Mimi’s actions differ:',
      columns: ['English', 'Українська', 'Čeština'],
      rows: [
        ['SMS Recipient from Mimi', 'Одержувач SMS від Mimi', 'Příjemce SMS z Mimi'],
        ['SMS Text from Mimi', 'Текст SMS від Mimi', 'Text SMS z Mimi'],
        ['Read Message with Mimi', 'Прочитати повідомлення через Mimi', 'Přečíst zprávu přes Mimi'],
        ['Pass Unread Message to Mimi', 'Передати Mimi непрочитане повідомлення', 'Předat Mimi nepřečtenou zprávu'],
        ['End of Unread Messages for Mimi', 'Кінець непрочитаних повідомлень для Mimi', 'Konec nepřečtených zpráv pro Mimi'],
      ],
    },
  },
  guides: {
    'wysylanie-sms': {
      metaTitle: 'Send texts with Mimi without tapping — the “Mimi SMS” shortcut',
      metaDescription:
        'The “Mimi SMS” shortcut step by step, with screenshots: actions, the “Notification” trigger, the filter and Mimi’s settings.',
      cardTitle: 'Sending texts without tapping',
      cardDescription: 'Say who to text and what to write, answer “yes”, and the text goes out by itself. The “Mimi SMS” shortcut.',
      title: 'Sending texts without tapping',
      lead: 'iOS doesn’t let apps send texts on their own, so Mimi does it with the “Mimi SMS” shortcut. You create it once. Then you say what to write and to whom, and after your “yes” the message goes out by itself: in the car with a locked iPhone too, and since version 1.6 also from the iPhone, without the message form.',
      requirements: ['iPhone with iOS 27', 'Mimi 1.4 or later', 'Notifications allowed for Mimi'],
      copy: [
        { label: 'Shortcut name', value: 'Mimi SMS' },
        { label: 'Notification filter', value: 'SMS Send' },
      ],
      groups: [
        {
          title: 'Create the shortcut',
          steps: [
            openShortcuts('the “Mimi SMS” row'),
            {
              title: 'Name the shortcut “Mimi SMS”',
              body: ['Tap the name “New Shortcut” at the top and choose “Rename”. Type “Mimi SMS” and confirm with the ✓ key.'],
              shots: [
                {
                  src: 'sms-menu',
                  alt: 'The menu under the shortcut name, the first item is “Rename”',
                  rings: [[84, 88, 150, 34]],
                },
                { src: 'sms-name', alt: 'The name field with “Mimi SMS”', rings: [[13, 65, 376, 38]] },
              ],
            },
            {
              title: 'Add two Mimi actions',
              body: [
                'Tap “Search” and type “Mimi”. Choose “SMS Recipient from Mimi” from the list.',
                'Search for “Mimi” again and choose “SMS Text from Mimi”.',
              ],
              tip: 'No Mimi actions in the list? Update Mimi, open it once and come back to Shortcuts. “Number from Mimi” in the screenshot isn’t needed here; Mimi has it since version 1.5.',
              shots: [
                {
                  src: 'sms-lista',
                  alt: 'Mimi’s actions in the search results, including “SMS Recipient from Mimi” and “SMS Text from Mimi”',
                  rings: [
                    [18, 409, 366, 55],
                    [18, 475, 366, 55],
                  ],
                },
                { src: 'sms-tresc', alt: 'The shortcut with “SMS Recipient from Mimi” and “SMS Text from Mimi”' },
              ],
            },
            {
              title: 'Add the “Send Message” action',
              body: [
                'Search for “Send Message” and tap the first result.',
                'The text fills in by itself: “Send SMS Text from Mimi to Recipients”. If the message field is empty, touch and hold it and choose “SMS Text from Mimi”.',
              ],
              shots: [{ src: 'sms-wyslij', alt: 'The search result “Send Message”', rings: [[18, 192, 366, 56]] }],
            },
            {
              title: 'Insert the recipient',
              body: ['Touch and hold “Recipients” until a menu appears. Choose “SMS Recipient from Mimi”.'],
              tip: 'A short tap opens a contact search with a “To:” field. Don’t type anything there — close it and hold the field longer.',
              shots: [
                {
                  src: 'sms-dodane',
                  alt: 'The “Send” action with the text filled in and an empty “Recipients” field',
                  rings: [[33, 349, 110, 33]],
                },
                {
                  src: 'sms-odbiorcy-menu',
                  alt: 'The menu after touching and holding the field, with “SMS Recipient from Mimi” at the bottom',
                  rings: [[28, 588, 212, 48]],
                },
              ],
            },
            {
              title: 'Check that the compose sheet is off',
              body: [
                'Tap the arrow at the end of the “Send” action. “Show Compose Sheet” has to be off — otherwise the text will wait for a tap on the iPhone.',
              ],
              shots: [
                {
                  src: 'sms-odbiorca-gotowy',
                  alt: 'The finished “Send” action with an arrow to expand it',
                  rings: [[295, 356, 39, 39]],
                },
                {
                  src: 'sms-arkusz-wl',
                  alt: 'The expanded action with “Show Compose Sheet” turned off',
                  rings: [[20, 404, 362, 46]],
                },
              ],
            },
          ],
        },
        {
          title: 'Add the trigger',
          intro:
            'After your “yes”, Mimi sends herself a silent notification. The trigger waits for it and runs the shortcut in the background, with a locked iPhone too.',
          steps: [
            ...triggerSteps('SMS Send', [
              FILTER_ADD,
              FILTER_FIELD,
              {
                src: 'sms-filtr-tekst',
                alt: 'The filter “Title contains SMS Send”',
                rings: [[170, 227, 112, 34]],
              },
            ]),
            {
              title: 'Compare the result',
              body: ['This is the finished shortcut: the trigger, two Mimi actions and “Send”.', LEAVE],
              shots: [{ src: 'sms-gotowy', alt: 'The finished “Mimi SMS” shortcut with the trigger and three actions' }],
            },
          ],
        },
        {
          title: 'Turn it on in Mimi and test it',
          steps: [
            {
              title: 'Turn on the switch in Mimi',
              body: [
                'In Mimi tap the gear icon and, under “Texting without Tapping”, open the “Mimi SMS” row. Before Mimi 1.6 this part is called “Texts in the Car”. At the bottom turn on “The “Mimi SMS” shortcut is ready”.',
                'If you see “Allow Mimi to Send Notifications” there, tap it and allow. Without it the trigger gets no signal.',
              ],
              shots: [
                { src: 'set-sms', alt: 'Mimi’s settings, “Texting without Tapping”', rings: [[14, 473, 374, 56]] },
                {
                  src: 'mimi-wysylka-2',
                  alt: 'The “Texting without Tapping” screen with the “The “Mimi SMS” shortcut is ready” switch turned on',
                  rings: [[14, 519, 374, 56]],
                },
              ],
            },
            {
              title: 'Send the first text while parked',
              body: [
                'Say, for example, “text Anna that I’m on my way”. Mimi reads the message back and asks “Should I send this?”. Say “yes” or tap “Send” on the iPhone or car screen. Before Mimi 1.6 this works only when the iPhone is connected to the car.',
                ALLOW,
              ],
            },
          ],
        },
      ],
      older: {
        title: 'On iOS 26 or earlier?',
        intro:
          'Follow steps 1–6 and then turn on the switch in Mimi right away. These versions have no “Notification” trigger, so the shortcut only runs in the car, with the iPhone unlocked, and its part in Mimi’s Settings is called “Texts in the Car”. The switch from step 6 may be called “Show When Run”.',
      },
      problems: [
        {
          q: 'Mimi says the text wasn’t sent',
          a: 'Check in turn: the filter is “SMS Send” with no space at the end, the shortcut is called “Mimi SMS”, notifications are allowed for Mimi, and you chose “Always Allow” on the first run. The “Texting without Tapping” screen shows when the trigger last worked.',
        },
        {
          q: 'The iPhone shows a message window instead of sending',
          a: '“Show Compose Sheet” is on. Go back to step 6 and turn it off.',
        },
        {
          q: 'The shortcut stopped working after I changed Mimi’s language',
          a: 'The shortcut name and the filter text depend on the language. You’ll find the current ones in Mimi on the “Texting without Tapping” screen. Correct them in the shortcut.',
        },
        {
          q: 'Do I need the shortcut outside the car?',
          a: 'You don’t have to have it. Without the shortcut, Mimi opens a ready text on the iPhone that you confirm with one tap. With it, since version 1.6, the text goes out after your “yes”. Prefer the form? Turn off “From the iPhone too, without the form”. A text to several people at once always uses the form.',
        },
      ],
    },

    'nowe-wiadomosci': {
      metaTitle: 'Have Mimi read new texts aloud — a Shortcuts automation',
      metaDescription:
        'How to set up the “Message” automation so that Mimi reads new texts and iMessages aloud in the car. Every step with a screenshot.',
      cardTitle: 'Reading new messages',
      cardDescription: 'Mimi reads texts and iMessages aloud as soon as they arrive. One action and one condition.',
      title: 'Reading new messages aloud',
      lead: 'iOS doesn’t give apps access to text messages. But an automation in Shortcuts can pass a new message to Mimi. You set it up once, and in the car Mimi reads texts and iMessages as soon as they arrive. Their text stays on the iPhone, for 12 hours at most, and never goes to the Claude model.',
      requirements: ['iPhone with iOS 27', 'Mimi 1.4 or later'],
      groups: [
        {
          title: 'Set up the trigger',
          steps: [
            openShortcuts('“New Messages”'),
            {
              title: 'Choose “Automation”, then “Message”',
              body: ['Below the “Search” field tap “Automation”. Under “Communication” choose “Message”.'],
              shots: [
                {
                  src: 'new-pusty',
                  alt: 'An empty new shortcut with the “Automation” category below the search field',
                  rings: [[23, 502, 138, 45]],
                },
                {
                  src: 'new-auto',
                  alt: 'The list of triggers with “Message” under “Communication”',
                  rings: [[19, 712, 364, 64]],
                },
              ],
            },
            {
              title: 'Decide whose messages Mimi should read',
              body: [
                'From chosen people: tap the second, pale “Sender” field and pick contacts. Then go to step 5.',
                'From everyone: leave that field empty and do step 4.',
              ],
              shots: [
                {
                  src: 'new-blok',
                  alt: 'The block “When I receive a message where Sender is” with an empty field',
                  rings: [[136, 270, 78, 31]],
                },
              ],
            },
            {
              title: 'From everyone: a condition with a space',
              body: [
                'Tap the first word “Sender” and choose “Message”. Then tap the “Text” field, type a single space and confirm with the ✓ key.',
                'Every message longer than one word contains a space, so the condition almost always matches. Mimi won’t read a one-word message such as “OK”.',
              ],
              shots: [
                {
                  src: 'new-war',
                  alt: 'The condition menu with “Sender” and “Message”',
                  rings: [[12, 360, 240, 36]],
                },
                {
                  src: 'new-tekst-pusty',
                  alt: 'The condition “Message contains” with an empty “Text” field',
                  rings: [[215, 270, 52, 31]],
                },
                {
                  src: 'new-spacja',
                  alt: 'The condition “Message contains” with a single space',
                  rings: [[208, 227, 38, 34]],
                },
              ],
            },
          ],
        },
        {
          title: 'Pass the message to Mimi',
          steps: [
            {
              title: 'Add “Read Message with Mimi”',
              body: ['Tap “Search”, type “Mimi” and choose “Read Message with Mimi”.'],
              tip: 'No Mimi actions in the list? Update Mimi, open it once and come back to Shortcuts. “Number from Mimi” in the screenshot comes with version 1.5 and later.',
              shots: [
                {
                  src: 'new-lista',
                  alt: 'Mimi’s actions, including “Read Message with Mimi”',
                  rings: [[18, 343, 366, 55]],
                },
              ],
            },
            {
              title: 'Insert the message into “Content”',
              body: [
                'Tap the pale “Content” field, then “Select Variable” above the keyboard.',
                'Tap the blue “Message” below the trigger block.',
              ],
              shots: [
                {
                  src: 'new-pole',
                  alt: 'The cursor in the “Content” field, “Select Variable” above the keyboard',
                  rings: [[20, 512, 140, 44]],
                },
                {
                  src: 'new-wybor',
                  alt: 'The “Select Variable” screen with “Message” below the trigger',
                  rings: [[145, 362, 114, 34]],
                },
              ],
            },
            {
              title: 'Change it to “Content”',
              body: ['Tap the inserted “Message”. Under “Get” choose “Content” and pull the panel down.'],
              shots: [
                {
                  src: 'new-wstawiona',
                  alt: 'The Mimi action with the “Message” variable inserted',
                  rings: [[121, 345, 120, 31]],
                },
                {
                  src: 'new-wlasciwosci',
                  alt: 'The list of message properties, the second one is “Content”',
                  rings: [[23, 671, 356, 48]],
                },
              ],
            },
            {
              title: 'Do the same for “Sender”',
              body: [
                'Tap the pale “Sender” field, “Select Variable” and the blue “Message”. Tap the inserted variable and choose “Sender”.',
              ],
              shots: [
                {
                  src: 'new-nadawca',
                  alt: 'The list of message properties with “Sender” selected',
                  rings: [[23, 771, 356, 48]],
                },
              ],
            },
            {
              title: 'Compare the result',
              body: ['The Mimi action should have two blue variables: “Content” and “Sender”.', LEAVE],
              shots: [{ src: 'new-gotowy', alt: 'The finished automation: the condition with a space and the Mimi action with two variables' }],
            },
          ],
        },
        {
          title: 'Check it in Mimi',
          steps: [
            {
              title: 'Look at the reading settings',
              body: [
                'In Mimi tap the gear icon and, under “Reading Messages”, open “New Messages”. “Read new messages aloud” is on from the start.',
                'Turn on “Also outside the car” if you want to test the automation without a car. Mimi then reads the message through the iPhone speaker or headphones.',
              ],
              shots: [
                { src: 'set-sms', alt: 'Mimi’s settings, “Reading Messages”', rings: [[14, 660, 374, 53]] },
                {
                  src: 'mimi-nowe-2',
                  alt: 'The switches “Read new messages aloud” and “Also outside the car”',
                  rings: [[14, 402, 374, 107]],
                },
              ],
            },
            {
              title: 'Receive the first message with the iPhone in your hand',
              body: [
                'Ask someone for a message longer than one word. ' + ALLOW,
                'When everything works, the “Reading Messages” screen shows the time of the last message.',
              ],
            },
          ],
        },
      ],
      older: {
        title: 'On iOS 26 or earlier?',
        intro: 'There you create the automation on a separate tab:',
        steps: [
          'In the Shortcuts app open the “Automation” tab, tap “+” and choose “Message”.',
          'Choose the senders. To have Mimi read messages from everyone, type a single space in the “Message Contains” field.',
          'Select “Run Immediately” and continue. Choose a new, blank automation.',
          'Search for “Mimi” and add “Read Message with Mimi”.',
          'In the “Content” field insert the “Shortcut Input” variable, tap it and choose “Content”. In the “Sender” field insert the same variable and choose “Sender”.',
          'Save with the “Done” button.',
        ],
      },
      problems: [
        {
          q: 'A message arrived but Mimi is silent',
          a: 'If Mimi is listening or speaking, or a call is in progress, the message waits. Say “read my messages” or tap “New messages” on the car screen.',
        },
        {
          q: 'Mimi reads messages but doesn’t know who sent them',
          a: 'The “Sender” field in the Mimi action is empty, or the inserted variable is “Message” rather than “Sender”. Correct it as in step 8.',
        },
        {
          q: 'How do I reply in the car?',
          a: 'Say, for example, “reply that I’ll be there in 10 minutes”. Sending in the car needs the other shortcut, “Mimi SMS”.',
        },
        {
          q: 'Will Mimi read messages from before the drive?',
          a: 'This automation only passes new ones. Older ones have their own shortcut, “Mimi SMS Inbox”.',
        },
      ],
    },

    nieprzeczytane: {
      metaTitle: 'Unread texts from before the drive — the “Mimi SMS Inbox” shortcut',
      metaDescription:
        'The “Mimi SMS Inbox” shortcut step by step, with screenshots: finding unread messages, the loop, the triggers and Mimi’s settings.',
      cardTitle: 'Unread from before the drive',
      cardDescription: 'Mimi reads messages that arrived before the drive and are still unread. The longest of the shortcuts: “Mimi SMS Inbox”.',
      title: 'Unread messages from before the drive',
      lead: 'The “Mimi SMS Inbox” shortcut finds unread messages from the last 12 hours and passes them to Mimi. This is the longest guide, but you do it once. The text of the messages stays on the iPhone.',
      requirements: [
        'iPhone with iOS 27',
        'Mimi 1.4 or later',
        'Notifications allowed for Mimi',
        'Reading new messages aloud turned on',
      ],
      copy: [
        { label: 'Shortcut name', value: 'Mimi SMS Inbox' },
        { label: 'Notification filter', value: 'SMS Inbox' },
      ],
      groups: [
        {
          title: 'Find the unread messages',
          steps: [
            openShortcuts('“Unread from Before the Drive”'),
            {
              title: 'Name the shortcut “Mimi SMS Inbox”',
              body: ['Tap the name “New Shortcut” at the top and choose “Rename”. Type “Mimi SMS Inbox” and confirm with the ✓ key.'],
              shots: [{ src: 'unr-name', alt: 'The name field with “Mimi SMS Inbox”', rings: [[13, 65, 376, 38]] }],
            },
            {
              title: 'Add “Find Message”',
              body: ['Search for “Find” and choose “Find Message” with the green Messages icon.'],
              shots: [
                {
                  src: 'unr-lista',
                  alt: 'Search results for “Find”, the fourth one is “Find Message”',
                  rings: [[18, 391, 366, 55]],
                },
              ],
            },
            {
              title: 'The first filter: “Not Is Read”',
              body: [
                'Tap “Add Filter”. Shortcuts inserts “Is Read”.',
                'Tap that filter and change it to “Not Is Read”.',
              ],
              shots: [
                {
                  src: 'unr-blok',
                  alt: 'The “Find Message” action with the “Add Filter” button',
                  rings: [[27, 240, 108, 32]],
                },
                {
                  src: 'unr-nieprz-menu',
                  alt: 'The filter menu, the second item is “Not Is Read”',
                  rings: [[12, 362, 242, 36]],
                },
              ],
            },
            {
              title: 'The second filter: “Date”, the last 12 hours',
              body: [
                'Shortcuts usually adds a filter “Date is in the last 7 days” by itself. Change 7 to 12 and “days” to “hours”.',
                'If there is no such filter, tap “Add Filter” again, choose “Date” in the new filter and set the condition to “is in the last”.',
              ],
              shots: [
                {
                  src: 'unr-nieprz',
                  alt: 'The filter “Date is in the last 7 days”',
                  rings: [[221, 226, 96, 33]],
                },
                { src: 'unr-jednostka', alt: 'The unit menu with “hours”', rings: [[149, 444, 240, 36]] },
              ],
            },
            {
              title: 'Sort and limit to 10',
              body: ['Set “Sort by” to “Date” and “Order” to “Latest First”.', 'Turn on “Limit” and set 10 items with the “+” button.'],
              shots: [
                {
                  src: 'unr-limit-10',
                  alt: 'The finished action: two filters, latest first, limit of 10 items',
                  rings: [[14, 356, 374, 178]],
                },
              ],
            },
          ],
        },
        {
          title: 'Pass them to Mimi one by one',
          steps: [
            {
              title: 'Add “Repeat with Each”',
              body: ['Search for “Repeat” and choose “Repeat with Each”. Two blocks appear: the beginning and “End Repeat”.'],
              shots: [
                { src: 'unr-petla-lista', alt: 'Search results for “Repeat”', rings: [[18, 259, 366, 55]] },
                {
                  src: 'unr-petla',
                  alt: 'The shortcut with the blocks “Repeat with each item in” and “End Repeat”',
                  rings: [
                    [14, 513, 374, 92],
                    [14, 621, 374, 58],
                  ],
                },
              ],
            },
            {
              title: 'Move the Mimi action inside',
              body: [
                'Search for “Mimi” and add “Pass Unread Message to Mimi”. It lands at the end of the shortcut.',
                'Touch and hold it and drag it between the two blocks. When it’s inside, it is indented on the left.',
              ],
              shots: [
                {
                  src: 'unr-mimi-lista',
                  alt: 'Mimi’s actions, including “Pass Unread Message to Mimi”',
                  rings: [[18, 541, 366, 55]],
                },
                { src: 'unr-przeciaganie', alt: 'The Mimi action being dragged above the “End Repeat” block' },
                {
                  src: 'unr-przeciagniete',
                  alt: 'The indented Mimi action inside the loop',
                  rings: [[36, 513, 352, 92]],
                },
              ],
            },
            {
              title: 'Insert “Repeat Item” into “Content”',
              body: [
                'Tap the pale “Content” field, “Select Variable” above the keyboard, and then “Repeat Item”.',
                'A list of properties opens. Choose “Body” and pull the panel down.',
              ],
              tip: 'Next to it is “Repeat Index” — that’s only a sequence number, not the message.',
              shots: [
                {
                  src: 'unr-pole',
                  alt: 'The cursor in the “Content” field, “Select Variable” above the keyboard',
                  rings: [[20, 512, 140, 44]],
                },
                {
                  src: 'unr-wybor',
                  alt: 'Variables inside the loop: “Repeat Index” and “Repeat Item”',
                  rings: [[206, 466, 134, 35]],
                },
                {
                  src: 'unr-tresc',
                  alt: 'The list of properties with “Body” selected',
                  rings: [[16, 537, 370, 50]],
                },
              ],
            },
            {
              title: 'Do the same for “Sender” and “Date”',
              body: [
                'Insert “Repeat Item” into both fields and choose the property with the same name as the field. In the end the action has three blue variables.',
              ],
              shots: [
                {
                  src: 'unr-nadawca',
                  alt: 'The list of properties with “Sender” selected',
                  rings: [[16, 641, 370, 50]],
                },
                { src: 'unr-data', alt: 'The list of properties with “Date” selected', rings: [[16, 693, 370, 50]] },
                {
                  src: 'unr-pola',
                  alt: 'The Mimi action with the variables “Body”, “Sender” and “Date”',
                  rings: [[36, 513, 352, 92]],
                },
              ],
            },
            {
              title: 'Finish with “End of Unread Messages for Mimi”',
              body: ['Search for “Mimi” and add it at the very end, below the “End Repeat” block. It tells Mimi that she has everything.'],
              shots: [
                {
                  src: 'unr-koniec',
                  alt: 'The “End of Unread Messages for Mimi” action below the loop',
                  rings: [[14, 589, 374, 92]],
                },
              ],
            },
          ],
        },
        {
          title: 'Add the triggers',
          intro:
            '“Notification” runs the shortcut when you say “read my unread messages”, with a locked iPhone too. “CarPlay” runs it by itself, right after the iPhone connects to the car.',
          steps: [
            ...triggerSteps(
              'SMS Inbox',
              [
                {
                  src: 'unr-gotowy',
                  alt: 'The beginning of the shortcut with the filter “Title contains SMS Inbox”',
                  rings: [[170, 227, 114, 34]],
                },
              ],
              {
                block: {
                  src: 'unr-trig-blok',
                  alt: 'The beginning of the shortcut with the block “When I receive a notification from”',
                  rings: [[79, 217, 52, 32]],
                },
              },
            ),
            {
              title: 'Add the “CarPlay” trigger',
              body: [
                'Tap “Search” and “Automation” once more, then choose “CarPlay” with the “Is Connected” option.',
                'Mimi will read unread messages by herself after the iPhone connects, as long as reading new messages aloud is turned on.',
                LEAVE,
              ],
            },
          ],
        },
        {
          title: 'Turn it on in Mimi and test it',
          steps: [
            {
              title: 'Turn on the switch in Mimi',
              body: [
                'In Mimi tap the gear icon and, under “Reading Messages”, open “Unread from Before the Drive”. Turn on “The “Mimi SMS Inbox” shortcut is ready”.',
              ],
              shots: [
                { src: 'set-sms', alt: 'Mimi’s settings, “Reading Messages”', rings: [[14, 712, 374, 53]] },
                {
                  src: 'mimi-odczyt-2',
                  alt: 'The “Unread from Before the Drive” screen with the switch turned on',
                  rings: [[14, 278, 374, 74]],
                },
              ],
            },
            {
              title: 'Run the shortcut for the first time while parked',
              body: [
                'In Shortcuts open “Mimi SMS Inbox” and tap ▶ in the bottom-right corner. ' + ALLOW,
                'Then look at Mimi: next to “Last check” you’ll see the time and what the shortcut passed.',
              ],
            },
          ],
        },
      ],
      older: {
        title: 'On iOS 26 or earlier?',
        intro:
          'The “Find Message” action is available from iOS 26, so this shortcut can’t be made on an older system. Reading new messages works without it. On iOS 26:',
        steps: [
          'Follow steps 1–11. The “Is Read” filter may be called “Unread” — then choose it and don’t change anything in it. The “Sender” property may be called “Author”.',
          'To have Mimi read by herself after connecting to the car, open the “Automation” tab, tap “+”, choose “CarPlay” (“Connects”), select “Run Immediately” and as the action choose “Run Shortcut” with “Mimi SMS Inbox”.',
          'The request “read my unread messages” only works when the iPhone is unlocked, because Mimi has to open the Shortcuts app.',
        ],
      },
      problems: [
        {
          q: 'Mimi says “no sender” or “no date”',
          a: 'That field of the “Pass Unread Message to Mimi” action is empty. Fill it in as in steps 9 and 10.',
        },
        {
          q: 'I see the note “older ones skipped”',
          a: 'The “Find Message” action has no date filter. Add it as in step 5.',
        },
        {
          q: 'The shortcut works with ▶ but not when I ask',
          a: 'Check that the trigger filter is “SMS Inbox” with no space at the end, that notifications are allowed for Mimi and that the switch in Mimi is on.',
        },
        {
          q: 'Mimi says nothing after connecting to the car',
          a: 'That’s how it should be when there is nothing new. Mimi only reads messages she hasn’t read to you yet.',
        },
      ],
    },

    polaczenia: {
      metaTitle: 'Call with Mimi without confirming — the “Mimi Call” shortcut',
      metaDescription:
        'The “Mimi Call” shortcut step by step, with screenshots. Say “call…”, and the iPhone connects without an extra question.',
      cardTitle: 'Calling without confirming',
      cardDescription: 'Say “call Anna”, and the iPhone connects without an extra question. The “Mimi Call” shortcut.',
      badge: 'Mimi 1.5 or later',
      title: 'Calling without confirming',
      lead: 'When an app wants to make a call, iOS shows a question and waits for a tap. The “Mimi Call” shortcut skips it: you say “call Anna”, Mimi says who she is calling and connects. You create it once.',
      notice:
        'This shortcut needs Mimi 1.5 or later. If “Number from Mimi” isn’t in the list in step 3, update Mimi in the App Store, open it once and come back to Shortcuts.',
      requirements: ['iPhone with iOS 27', 'Mimi 1.5 or later', 'Notifications allowed for Mimi'],
      copy: [{ label: 'Shortcut name and notification filter', value: 'Mimi Call' }],
      groups: [
        {
          title: 'Create the shortcut',
          steps: [
            { ...openShortcuts(''), body: ['Shortcuts is an Apple app that is already on your iPhone.'] },
            {
              title: 'Name the shortcut “Mimi Call”',
              body: ['Tap the name “New Shortcut” at the top and choose “Rename”. Type “Mimi Call” and confirm with the ✓ key.'],
              shots: [{ src: 'call-name', alt: 'The name field with “Mimi Call”', rings: [[13, 65, 376, 38]] }],
            },
            {
              title: 'Add “Number from Mimi”',
              body: ['Tap “Search”, type “Mimi” and choose “Number from Mimi”.'],
              shots: [
                {
                  src: 'call-lista',
                  alt: 'Mimi’s actions, the first one is “Number from Mimi”',
                  rings: [[18, 277, 366, 56]],
                },
              ],
            },
            {
              title: 'Add “Call”',
              body: [
                'Search for “Call” and choose the action with the green phone icon.',
                'The number fills in by itself: it should say “Call Number from Mimi”.',
              ],
              shots: [
                { src: 'call-polacz', alt: 'The search result “Call”', rings: [[18, 192, 366, 56]] },
                {
                  src: 'call-dodane',
                  alt: 'The shortcut with “Number from Mimi” and “Call Number from Mimi”',
                  rings: [[14, 197, 374, 58]],
                },
              ],
            },
          ],
        },
        {
          title: 'Add the trigger',
          intro: 'Mimi signals the shortcut with a silent notification. The trigger waits for it and starts the call.',
          steps: [
            ...triggerSteps(
              'Mimi Call',
              [
                {
                  src: 'call-gotowy',
                  alt: 'The finished shortcut with the filter “Title contains Mimi Call”',
                  rings: [[170, 227, 102, 34]],
                },
              ],
              {
                block: {
                  src: 'call-trig-blok',
                  alt: 'The block “When I receive a notification from” with an empty “App” field',
                  rings: [[79, 217, 52, 32]],
                },
              },
            ),
          ],
        },
        {
          title: 'Turn it on in Mimi and test it',
          steps: [
            {
              title: 'Turn on the switch in Mimi',
              body: [
                LEAVE,
                'In Mimi tap the gear icon and go to Settings → “Calling without Confirming” → “Mimi Call” Shortcut. Below the steps turn on “The “Mimi Call” shortcut is ready”.',
              ],
            },
            {
              title: 'Make the first call with the iPhone in your hand',
              body: ['Say “call” and a name from your Contacts. ' + ALLOW],
            },
          ],
        },
      ],
      older: {
        title: 'On iOS 26 or earlier?',
        intro:
          'These versions have no “Notification” trigger, so the shortcut won’t start. Mimi then calls as before: iOS shows a question that you confirm with a tap.',
      },
      problems: [
        {
          q: 'The iPhone still asks whether to call',
          a: 'That happens when the shortcut didn’t start — Mimi then calls the usual way. Check the “Mimi Call” filter, notifications for Mimi and the switch in Mimi.',
        },
        {
          q: 'Could it call the wrong person?',
          a: 'If several people match, or the name matches only in part, Mimi asks first. Before connecting she says who she is calling and shows “Cancel”.',
        },
        {
          q: 'What about emergency numbers?',
          a: 'Short numbers such as 112 and codes with * and # always go the usual way, with the system question.',
        },
        {
          q: 'Do I need the shortcut in CarPlay?',
          a: 'No. In the car Mimi calls without asking even without it.',
        },
      ],
    },
  },
};

export default content;
