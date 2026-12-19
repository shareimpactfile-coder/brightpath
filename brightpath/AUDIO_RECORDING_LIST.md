# AUDIO_RECORDING_LIST.md — Voice Recording Guide for BrightPath (အလင်းလမ်း)

Record warm, child-friendly voice clips (recommended 64kbps mono MP3 to keep total app size well under 5MB) and drop them into:
- Burmese clips: `assets/audio/my/<key>.mp3`
- English clips: `assets/audio/en/<key>.mp3`

After adding `.mp3` files, register the recorded `<key>` names inside `assets/audio/manifest.json` (for example: `{"my": ["profile_welcome"], "en": ["profile_welcome"]}`) so `audio.js` plays them first without unnecessary network probes.

## Global & Home Hub

| Audio Key | Burmese (`my`) | English (`en`) |
|---|---|---|
| `profile_welcome` | မင်္ဂလာပါ! ဘယ်သူကစားမလဲ? အကောင့်ဖွင့်စရာမလိုဘဲ ကိုယ်ပိုင်အိုင်ကွန်လေးကို ရွေးချယ်ပြီး စတင်လိုက်ပါ။ | Welcome! Who is exploring today? No email or password needed. Pick an icon to save your own badges on this phone. |
| `hub_welcome` | ကြိုဆိုပါတယ် ဒီနေ့ ဘယ်အိပ်မက်ခရီးကို သွားကြမလဲ? | Hello Which dream mission will you explore today? |
| `mission_card_solar` | ဆိုလာ အင်ဂျင်နီယာ နေရောင်ခြည်နဲ့ ရွာလေးကို အလင်းပေးကြမယ် | Solar Engineer Turn sunlight into safe power for the village |
| `mission_card_doctor` | ကျေးလက် ဆရာဝန် သိပ္ပံနည်းကျ ဓာတ်ဆားရည်ဖျော်ပြီး ကြင်နာမှုနဲ့ ကုသမယ် | Village Doctor Measure fever and mix life-saving ORS with care |
| `mission_card_space` | အာကာသယာဉ်မှူး ဒုံးပျံကို ပတ်လမ်းထဲ ပို့ဆောင်ပြီး ကမ္ဘာမြေကို စောင့်ရှောက်မယ် | Space Explorer Launch into orbit and protect our shared Earth |
| `share_info` | အော့ဖ်လိုင်း မျှဝေနည်း ဒီအက်ပ်ကို ဖုန်းထဲမှာ သိမ်းထားပြီး အင်တာနက်မရှိတဲ့နေရာတွေမှာ မျှဝေသုံးစွဲနိုင်ပါတယ်။ ၁။ အင်တာနက်ရှိချိန်မှာ ဝက်ဘ်ဆိုက်ကို တစ်ကြိမ်ဖွင့်ပြီး "အော့ဖ်လိုင်း အသင့်ဖြစ်ပြီ ✓" ပေါ်အောင် စောင့်ပါ။ ၂။ Browser မီနူးမှ "Add to Home screen" ကိုနှိပ်ပြီး ဖုန်းမျက်နှာပြင်ပေါ် တင်ထားပါ။ ၃။ ဆရာ/ဆရာမများအနေနဲ့ Local Wi-Fi Hotspot သို့မဟုတ် ဖိုင်မျှဝေစနစ် (USB / Bluetooth) ဖြင့် ဖိုင်တွဲတစ်ခုလုံးကို ကူးယူမျှဝေနိုင်ပါတယ်။ | How to Share Offline BrightPath works 100% in Airplane Mode after the first load and can be shared across camps and classrooms. 1. Open BrightPath once while online until the badge shows "Offline Ready ✓". 2. Tap "Add to Home Screen" in your browser menu so it launches like a native app. 3. Teachers can host the app folder on a local Wi-Fi hotspot or copy the folder via USB/Bluetooth file share. |

## Mission 1: Solar Engineer

| Audio Key | Burmese (`my`) | English (`en`) |
|---|---|---|
| `solar_intro_1` | နေရောင်ခြည်မှ လျှပ်စစ်စွမ်းအင် မီးပျက်နေတဲ့အခါ ဆိုလာ အင်ဂျင်နီယာတွေဟာ နေရောင်ခြည်ကနေ လျှပ်စစ်စွမ်းအင်ကို ဖမ်းယူပြီး ရွာလေးတွေအတွက် အလင်းရောင် ဖန်တီးပေးကြပါတယ်။ | Turning Sunlight into Electricity When power lines are down, Solar Engineers capture sunlight using solar panels so communities have clean, quiet energy. |
| `solar_intro_2` | ဘေးကင်းတဲ့ ဆားကစ်တစ်ခု ဘာလို့လိုသလဲ? ဆိုလာပြားကနေ ဘက်ထရီနဲ့ မီးလုံးဆီကို ဓာတ်အားထိန်းကိရိယာ (Charge Controller) မှတစ်ဆင့် စနစ်တကျ ချိတ်ဆက်မှသာ မီးလုံးမပျက်စီးဘဲ ဘေးကင်းစွာ လင်းနိုင်မှာပါ။ | Why a Safe Circuit Matters Electricity must flow through a Charge Controller into the Battery before reaching the LED Lamp—otherwise too much voltage can damage the light. |
| `solar_sim_intro` | ရွာသုံး ဆိုလာဆားကစ် တည်ဆောက်မယ် အောက်ပါ အစိတ်အပိုင်းများကို မှန်ကန်တဲ့အစီအစဉ်အတိုင်း တစ်ခုချင်းနှိပ်ပြီး ဝါယာကြိုး ဆက်ပေးပါ။ | Build a Village Solar Circuit Tap the 4 components in the safe order to connect the wires and power the LED lamp. |
| `solar_step_hint_0` | အဆင့် ၁။ "ဆိုလာပြား" ကို စနှိပ်ပါ။ | Step 1: Tap the Solar Panel to start the energy flow. |
| `solar_step_hint_1` | အဆင့် ၂။ ဓာတ်အားမလွန်အောင် "ထိန်းချုပ်စက်" ကို နှိပ်ပြီး ဆက်ပါ။ | Step 2: Connect to the Charge Controller to keep voltage safe. |
| `solar_step_hint_2` | အဆင့် ၃။ စွမ်းအင်သိမ်းဖို့ "ဘက်ထရီ" ကို ဆက်ပါ။ | Step 3: Connect the Battery to store the solar energy. |
| `solar_step_hint_3` | အဆင့် ၄။ အလင်းပေးဖို့ "LED မီးလုံး" ကို ဆက်ပါ။ | Step 4: Connect the LED Lamp to bring light! |
| `solar_err_controller_first` | သတိထားပါ! ဆိုလာပြားကနေ မီးလုံးနဲ့ ဘက်ထရီကို တိုက်ရိုက်ဆက်ရင် ဗို့အားများပြီး ပျက်စီးနိုင်ပါတယ်။ ထိန်းချုပ်စက်ကို အရင်ဆက်ပါ။ | Careful! Raw solar power can burn out the lamp or battery. Connect the Charge Controller first to protect them. |
| `solar_err_battery_next` | ကောင်းတယ်! ဒါပေမဲ့ စွမ်းအင်သိမ်းထားဖို့ ဘက်ထရီကို အရင်ချိတ်ဆက်ကြည့်ရအောင်။ | Good thinking, almost there! Connect the Battery first so energy can be stored safely. |
| `solar_err_wrong_order` | အရောင်တောက်နေတဲ့ အစိတ်အပိုင်းလေးကို အစီအစဉ်အတိုင်း နှိပ်ကြည့်ပါနော်။ | Follow the glowing next component to complete the safe closed circuit. |
| `solar_sim_connected` | အံ့ဩစရာပဲ! ဆားကစ်ပြည့်စုံသွားပြီ။ နေရောင်ခြည်အား ဘားတန်းကို ရွှေ့ပြီး စမ်းကြည့်ပါ။ | Amazing! The circuit is closed and energy is flowing! Slide the Sun Brightness to test charging speed. |
| `solar_hum_prompt` | ဒီည ဘယ်နေရာကို မီးပေးကြမလဲ? ညအချိန် ရောက်လာပါပြီ။ ဘက်ထရီထဲမှာ ဒီညအတွက် အဆောက်အဦ တစ်ခုတည်းကိုသာ မီးပေးနိုင်တဲ့ စွမ်းအင်ပဲ ကျန်ပါတော့တယ်။ ဘယ်နေရာကို ရွေးမလဲ? | Who Gets Light Tonight? Night falls and the battery only has enough power to light one building tonight. Which one will you power? |
| `solar_choice_a` | ကျေးလက် ဆေးပေးခန်း (ဖျားနေတဲ့ ကလေးငယ်တစ်ဦး အရေးပေါ်ကုသဖို့ လိုနေတယ်) | Village Clinic (a sick child needs urgent care tonight) |
| `solar_choice_b` | စာသင်တဲ (ကလေးများ ညနေပိုင်း စာအတူကျက်ဖို့) | Community Study Tent (children studying together) |
| `solar_choice_c` | ကိုယ့်အိမ်တစ်အိမ်တည်းပဲ မီးဖွင့်မယ် | Only My Own House |
| `solar_conseq_a` | ကြင်နာတတ်တဲ့ ရွေးချယ်မှုပါပဲ! ဆေးပေးခန်းလင်းလာလို့ ဆရာဝန်က ဖျားနေတဲ့ ကလေးငယ်ကို ဘေးကင်းစွာ ကုသပေးနိုင်ခဲ့ပါတယ်။ အင်ဂျင်နီယာကောင်းတွေဟာ အကူအညီအလိုအပ်ဆုံးသူတွေကို အရင်ကာကွယ်ပေးကြပါတယ်။ | A caring choice! With bright light in the clinic, the doctor safely treats the sick child. Great engineers use power to protect the most vulnerable first. |
| `solar_conseq_b` | ကောင်းမွန်တဲ့ စေတနာပါပဲ! စာသင်တဲမှာ ကလေးတွေ စာကြည့်နိုင်ခဲ့ပေမယ့် ဆေးပေးခန်းမှာတော့ လူနာလေးအတွက် အရေးပေါ်မီးလိုနေဆဲပါ။ ဒါပေမဲ့ အများအတွက် စဉ်းစားပေးတာ လေးစားစရာပါ။ | A generous thought! Children could read in the tent, though the clinic still urgently needed light for the sick child. Thinking of the community is wonderful. |
| `solar_conseq_c` | အိမ်မှာ မီးလင်းနေပေမယ့် ဆေးပေးခန်းဘက်က မှောင်မဲနေတာကို ကြည့်ပြီး စိတ်မကောင်း ဖြစ်မိတယ်မလား။ စွမ်းအင်ကို မျှဝေသုံးစွဲရင် တစ်ရွာလုံး ပိုလုံခြုံသွားပါတယ်။ | Your house is bright, yet looking out at the dark clinic feels lonely. Sharing energy keeps the whole community safer together. |
| `solar_reward` | ဂုဏ်ယူပါတယ်! ဆိုလာ အင်ဂျင်နီယာ လက်တွေ့သင်ခန်းစာ — နေရောင်ခြည်ဟာ ဘယ်တော့မှ မကုန်ခမ်းတဲ့ သန့်ရှင်းသော စွမ်းအင်ဖြစ်ပြီး ထိန်းချုပ်စက်နဲ့ စနစ်တကျ ချိတ်ဆက်တတ်ရင် မှောင်မဲနေတဲ့ ရပ်ရွာတွေကို အလင်းပေးနိုင်ပါတယ်။ | Well Done, Solar Engineer! Real-World Takeaway: Sunlight is free, clean energy—and with a safe circuit and an open heart, you can bring hope to an entire village. |

## Mission 2: Village Doctor

| Audio Key | Burmese (`my`) | English (`en`) |
|---|---|---|
| `doctor_intro_1` | ကိုယ်အပူချိန်နဲ့ ရေဓာတ် ကလေးတစ်ယောက် ဖျားနာပြီး ဝမ်းလျှောတဲ့အခါ ခန္ဓာကိုယ်ထဲက ရေနဲ့ ဆားဓာတ်တွေ ဆုံးရှုံးသွားတတ်ပါတယ်။ ကျေးလက် ဆရာဝန်တွေဟာ အပူချိန်တိုင်းပြီး ရေဓာတ်ကို ပြန်ဖြည့်ပေးကြပါတယ်။ | Fever & Hydration When a child has a high fever or stomach illness, their body loses water and vital salts quickly. Village Doctors check temperature and hydration first. |
| `doctor_intro_2` | အသက်ကယ် ဓာတ်ဆားရည် (ORS) သန့်ရှင်းတဲ့ ရေ၊ ဆားနဲ့ သကြားကို အချိုးအစား မှန်ကန်စွာ ရောစပ်ပေးခြင်းဖြင့် ခန္ဓာကိုယ်က ရေဓာတ်ကို မြန်မြန်စုပ်ယူနိုင်ပြီး အားအင်ပြန်ပြည့်လာစေပါတယ်။ | Life-Saving ORS Oral Rehydration Solution (ORS) mixes exact amounts of clean water, salt, and sugar so the body absorbs water fast and recovers strength. |
| `doctor_sim_step_1` | အဖျားတိုင်းခြင်းနှင့် ဓာတ်ဆားရည် ဖျော်စပ်ခန်း အဆင့် ၁။ အပူချိန်တိုင်းကိရိယာကို လူနာဆီ ဆွဲယူ (သို့) နှိပ်ပါ | Fever Check & Safe ORS Mixing Lab Step 1: Drag or tap the thermometer to check the patient |
| `doctor_patient_ok` | လူနာလေး မောပန်းနေပုံရတယ်။ အဖျားတိုင်းကြည့်ရအောင်။ | The young patient looks tired and weak. Let us check their fever. |
| `doctor_patient_fever` | ကိုယ်အပူချိန် 38.8°C! အဖျားရှိပြီး နှုတ်ခမ်းတွေ ခြောက်သွေ့နေတယ်။ ရေဓာတ်ဖြည့်ဖို့ လိုပြီ! | Temperature is 38.8°C! They have a fever and dry lips—time to mix safe ORS hydration! |
| `doctor_sim_step_2` | အဖျားတိုင်းခြင်းနှင့် ဓာတ်ဆားရည် ဖျော်စပ်ခန်း အဆင့် ၂။ ဓာတ်ဆားရည် (ORS) အချိုးကျ ဖျော်စပ်မယ် မှန်ကန်သော အချိုး — ရေသန့် ၁ လီတာ + ဆား ဇွန်းသေး ၁/၂ ဇွန်း + သကြား ဇွန်းသေး ၆ ဇွန်း | Fever Check & Safe ORS Mixing Lab Step 2: Mix Exact Oral Rehydration Solution (ORS) Safe Formula: 1 Liter Clean Water + ½ small spoon Salt + 6 small spoons Sugar |
| `doctor_recipe_guide` | မှန်ကန်သော အချိုး — ရေသန့် ၁ လီတာ + ဆား ဇွန်းသေး ၁/၂ ဇွန်း + သကြား ဇွန်းသေး ၆ ဇွန်း | Safe Formula: 1 Liter Clean Water + ½ small spoon Salt + 6 small spoons Sugar |
| `doctor_warn_no_water` | အိုးထဲမှာ ရေသန့် ၁ လီတာ အရင်ထည့်ဖို့ လိုပါသေးတယ်။ | Add 1 Liter of Clean Water first before mixing salt and sugar. |
| `doctor_warn_too_salty` | ဆားများသွားပြီ! ဆားအလွန်အကျွံပါရင် ခန္ဓာကိုယ်ထဲက ရေဓာတ်ကို ပိုထုတ်ပစ်တတ်ပါတယ်။ ပြန်ဆေးပြီး အစကနေ စနစ်တကျ ဖျော်ကြည့်ပါ။ | Too much salt! Extra salt pulls water out of the body and can be unsafe. Tap "Rinse Pitcher" and measure carefully. |
| `doctor_warn_unbalanced` | အချိုးအစား မမှန်သေးဘူးနော်။ ရေ ၁ လီတာ၊ ဆား ၁/၂ ဇွန်းနဲ့ သကြား ၆ ဇွန်း ဖြစ်အောင် စစ်ကြည့်ပါ။ | Not quite the safe ratio yet. Make sure you have 1 L Water, ½ spoon Salt, and 6 spoons Sugar. |
| `doctor_ors_perfect` | အတိအကျ မှန်ကန်ပါတယ်! ဒီဓာတ်ဆားရည်ကြောင့် လူနာလေး အားအင်ပြန်ပြည့်လာပါပြီ။ | Exact balance! The ORS is safe and ready—your patient drinks it and feels stronger! |
| `doctor_hum_prompt` | အခြားရွာမှ ဧည့်သည်လေး ရောက်လာတယ် တခြားဒေသကနေ ထွက်ပြေးလာရတဲ့ ကြောက်လန့်နေသော ကလေးတစ်ဦးဟာ ဒူးပွန်းပဲ့ဒဏ်ရာနဲ့ ရေဆာပြီး ဆေးခန်းရှေ့ ရောက်လာပါတယ်။ ဘယ်လိုလုပ်မလဲ? | A Stranger Arrives A frightened displaced child from another village arrives at your door with a scraped knee and deep thirst. What do you do? |
| `doctor_choice_a` | နွေးထွေးစွာ ကြိုဆိုပြီး ရေသန့်နဲ့ ပလာစတာ ကူညီပေးမယ် | Welcome them warmly with clean water and a bandage |
| `doctor_choice_b` | အပြင်မှာ ခဏစောင့်ခိုင်းထားမယ် | Ask them to wait outside for a while |
| `doctor_choice_c` | သူစိမ်းမို့ ပြန်လွှတ်လိုက်မယ် | Turn them away because they are a stranger |
| `doctor_conseq_a` | နှလုံးသားလှတဲ့ ဆရာဝန်ပါပဲ! ကလေးလေး ပြုံးပျော်ပြီး လုံခြုံသွားပါပြီ။ ဆရာဝန်တစ်ယောက်ရဲ့ ကတိသစ္စာဟာ ဘယ်နေရာကလာသူမဆို လူသားအားလုံးကို တန်းတူကူညီဖို့ပါ။ | True healer spirit! Clean water and kindness calm their fear right away. A doctor cares for every human being with equal dignity. |
| `doctor_conseq_b` | အပြင်မှာ စောင့်နေရတော့ ကလေးလေး ပိုကြောက်နေရှာတယ်။ နွေးထွေးတဲ့ စကားတစ်ခွန်းနဲ့ ရေတစ်ခွက်က သူ့အတွက် အားဆေးဖြစ်နိုင်ပါတယ်။ | Waiting outside alone feels scary when you are hurt. A warm smile and a cup of water mean the world to someone far from home. |
| `doctor_conseq_c` | ပြန်လွှတ်လိုက်ရင် ဒဏ်ရာပိုဆိုးသွားနိုင်ပါတယ်။ ကြင်နာမှုနဲ့ ဆေးကုသခွင့်ဟာ လူသားတိုင်းနဲ့ ထိုက်တန်တဲ့ အခွင့်အရေးပါ။ | Turning someone away leaves their injury untreated. Compassion knows no borders—every child deserves care. |
| `doctor_reward` | ဂုဏ်ယူပါတယ်! ကျေးလက် ဆရာဝန် လက်တွေ့သင်ခန်းစာ — တိကျတဲ့ အချိုးအစားနဲ့ ဖျော်တဲ့ ဓာတ်ဆားရည်ဟာ အသက်ကယ်နိုင်သလို၊ လူမျိုးနေရာမရွေး ကြင်နာစွာ ကြိုဆိုခြင်းဟာ စစ်မှန်သော ကုသမှုပါ။ | Well Done, Village Doctor! Real-World Takeaway: Exact science makes medicine safe, and equal kindness heals both the body and the heart. |

## Mission 3: Space Explorer

| Audio Key | Burmese (`my`) | English (`en`) |
|---|---|---|
| `space_intro_1` | ကမ္ဘာ့ဆွဲငင်အားနှင့် ပတ်လမ်း ဒုံးပျံတစ်စင်း အာကာသစခန်းဆီ ရောက်ဖို့ အပေါ်ကို တည့်တည့်ပစ်ရုံနဲ့ မရပါဘူး။ ကမ္ဘာ့ဆွဲငင်အားကို ကျော်လွှားပြီး ကမ္ဘာပတ်လမ်းထဲ လှည့်ပတ်နိုင်ဖို့ ထောင့်အစောင်းနဲ့ အရှိန် ဟန်ချက်ညီရပါတယ်။ | Gravity & Orbit To reach the Space Station, a rocket cannot just fly straight up—it needs both upward lift and sideways speed to curve smoothly into orbit around Earth. |
| `space_intro_2` | နယ်နိမိတ်မဲ့ ကမ္ဘာမြေ အာကာသပေါ်ကနေ ကမ္ဘာမြေကို ကြည့်လိုက်ရင် နိုင်ငံနယ်နိမိတ် မျဉ်းကြောင်းတွေ မမြင်ရပါဘူး။ ကျွန်တော်တို့အားလုံးဟာ အပြာရောင် အိမ်လေးတစ်လုံးတည်းမှာ အတူနေထိုင်ကြတာပါ။ | Earth Without Borders From space, astronauts see oceans, clouds, and green forests—no painted border lines anywhere. Earth is one shared home for all of us. |
| `space_sim_intro` | ပတ်လမ်းလွှတ်တင်ခြင်း ရူပဗေဒ စမ်းသပ်ခန်း လွှတ်တင်ထောင့် (Angle) နဲ့ လောင်စာအား (Thrust) ကို ချိန်ညှိပြီး အာကာသစခန်း စက်ဝိုင်းထဲ ရောက်အောင် ပစ်လွှတ်ပါ! | Orbital Launch Physics Simulator Adjust Launch Angle and Fuel Thrust, then tap LAUNCH to reach the Space Station orbit ring! |
| `space_ready_msg` | ထောင့်နဲ့ လောင်စာအားကို ချိန်ပြီး "ဒုံးပျံ လွှတ်တင်မယ်" ကို နှိပ်ပါ။ | Set your angle and fuel thrust, then tap LAUNCH. |
| `space_flying_msg` | ဒုံးပျံ ပျံတက်နေပြီ... လမ်းကြောင်းကို ကြည့်ပါ! | Liftoff! Watch gravity curve your trajectory... |
| `space_fail_low` | ဆွဲငင်အားက ပြန်ဆွဲချလိုက်ပြီ! လောင်စာအား (Thrust) ကို နည်းနည်း တိုးကြည့်ပါ။ | Gravity pulled the rocket back! Try increasing your Fuel Thrust. |
| `space_fail_escape` | အရှိန်များပြီး အာကာသထဲ လွင့်ထွက်သွားပြီ! လောင်စာအား လျှော့ပြီး ထောင့်ကို ၅၀°–၆၈° ကြား ထားကြည့်ပါ။ | Too fast or steep—you escaped Earth orbit! Lower Fuel Thrust slightly or aim around 52°–66°. |
| `space_fail_miss` | ပတ်လမ်းနား ရောက်ခါနီးပြီ! ထောင့် (52°–66°) နဲ့ လောင်စာအား (58%–74%) ကြား ချိန်ကြည့်ပါ။ | Close! Try aiming between 52°–66° with Fuel Thrust around 58%–74% to match the Space Station ring. |
| `space_success_orbit` | အောင်မြင်ပြီ! ဒုံးပျံဟာ အာကာသစခန်း ပတ်လမ်းထဲ ညင်သာစွာ ဝင်ရောက်သွားပါပြီ! | Smooth orbit achieved! You docked safely near the Space Station! |
| `space_hum_prompt` | နယ်နိမိတ်မရှိသော ကမ္ဘာမြေ အာကာသစခန်း ပြတင်းပေါက်ကနေ လှပတဲ့ ကမ္ဘာမြေကို ကြည့်နေစဉ် ရေသန့်စင်စက် အားနည်းသွားပါတယ်။ အဖွဲ့သားအားလုံးအတွက် ရေကို ဘယ်လိုစီမံမလဲ? | Earth Without Borders Looking down at Earth from the station window, the water recycler slows down for repairs. How will you handle the water supply? |
| `space_choice_a` | အဖွဲ့သားအားလုံးနဲ့ ညှိနှိုင်းပြီး ရေကို မျှတစွာ ခွဲဝေသုံးမယ် | Cooperate and ration water fairly with every crewmate |
| `space_choice_b` | ကိုယ့်အတွက် ရေပိုယူပြီး အရင်သုံးထားမယ် | Use extra water for yourself first |
| `space_choice_c` | တခြားသူတွေ မသိအောင် ရေဗူးတချို့ ဝှက်ထားမယ် | Hide a secret reserve just for yourself |
| `space_conseq_a` | မစ်ရှင်ခေါင်းဆောင်ကောင်း တစ်ယောက်ပါပဲ! အတူတကွ ခွဲဝေသုံးစွဲလို့ စက်ပြင်ပြီးတဲ့အထိ အဖွဲ့သားအားလုံး ဘေးကင်းခဲ့ပါတယ်။ ကမ္ဘာမြေဟာ ကျွန်တော်တို့အားလုံး ပိုင်ဆိုင်တဲ့ တစ်ခုတည်းသော အိမ်ပါ။ | True teamwork! By sharing fairly, the entire crew stays healthy until repairs finish. Like Earth below, our survival depends on caring for each other. |
| `space_conseq_b` | ကိုယ်တစ်ယောက်တည်း အဆင်ပြေပေမယ့် အဖွဲ့သားတွေ ရေငတ်နေရင် အာကာသစခန်းမှာ အတူအလုပ်လုပ်ဖို့ ခက်ခဲသွားပါမယ်။ | Taking extra leaves less for crewmates keeping the station running. In space—and on Earth—everyone depends on fair teamwork. |
| `space_conseq_c` | ရေကို ဝှက်ထားတဲ့အခါ ယုံကြည်မှု ပျက်ပြားတတ်ပါတယ်။ အခက်အခဲကြုံချိန်မှာ ပူးပေါင်းဆောင်ရွက်ခြင်းက အားအကြီးဆုံး စွမ်းအားပါ။ | Hiding supplies breaks trust on the crew. Cooperation is stronger than fear when resources are tight. |
| `space_reward` | ဂုဏ်ယူပါတယ်! အာကာသယာဉ်မှူး လက်တွေ့သင်ခန်းစာ — ရူပဗေဒနဲ့ ဟန်ချက်ညီမှုက ကျွန်တော်တို့ကို ကြယ်တွေဆီ ပို့ပေးနိုင်သလို၊ ပူးပေါင်းဆောင်ရွက်မှုကသာ ကျွန်တော်တို့ရဲ့ တစ်ခုတည်းသော ကမ္ဘာမြေကို စောင့်ရှောက်နိုင်ပါတယ်။ | Well Done, Space Explorer! Real-World Takeaway: Physics helps us reach the stars, and cooperation helps us protect our one shared home—Earth. |

