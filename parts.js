/* بنود الدروس + مشغل الفيديو داخل الصفحة
   الفيديوهات بتتضاف واحدة واحدة: كل مفتاح هنا معناه "المادة:رقم الدرس:رقم البند" */
window.MKParts = (function () {
  var VIDEOS = {
    "fin:0:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-01-02.mp4?v=20261214e",
    "fin:1:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-02-02.mp4?v=20261214e",
    "fin:2:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-03-02.mp4?v=20261214e",
    "fin:3:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-04-02.mp4?v=20261214e",
    "fin:4:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-05-02.mp4?v=20261214e",
    "fin:5:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-06-02.mp4?v=20261214e",
    "fin:6:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-07-02.mp4?v=20261214e",
    "fin:7:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-08-02.mp4?v=20261214e",
    "fin:8:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-09-02.mp4?v=20261214e",
    "fin:9:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-10-02.mp4?v=20261214e",
    "fin:10:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-11-02.mp4?v=20261214e",
    "fin:11:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-12-02.mp4?v=20261214e",
    "fin:12:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-13-02.mp4?v=20261214e",
    "fin:13:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-14-02.mp4?v=20261214e",
    "fin:14:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-15-02.mp4?v=20261214e",
    "fin:15:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-16-02.mp4?v=20261214e",
    "fin:16:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-17-02.mp4?v=20261214e",
    "fin:17:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-18-02.mp4?v=20261214e",
    "fin:18:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-19-02.mp4?v=20261214e",
    "fin:19:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-20-02.mp4?v=20261214e",
    "fin:20:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-21-02.mp4?v=20261214e",
    "fin:21:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fin-22-02.mp4?v=20261214e",
    "acc:0:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-01-01.mp4?v=20261214e",
    "acc:1:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-02-01.mp4?v=20261214e",
    "acc:2:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-03-01.mp4?v=20261214e",
    "acc:11:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-12-01.mp4?v=20261214e",
    "acc:12:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-13-01.mp4?v=20261214e",
    "acc:13:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-14-01.mp4?v=20261214e",
    "acc:14:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-15-01.mp4?v=20261214e",
    "acc:15:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-16-01.mp4?v=20261214e",
    "acc:16:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-17-01.mp4?v=20261214e",
    "acc:18:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-19-01.mp4?v=20261214e",
    "acc:19:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-20-02.mp4?v=20261214e",
    "ar:0:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-01-01.mp4?v=20261214e",
    "ar:1:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-02-01.mp4?v=20261214e",
    "ar:4:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-05-01.mp4?v=20261214e",
    "ar:5:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-06-01.mp4?v=20261214e",
    "ar:6:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-07-01.mp4?v=20261214e",
    "ar:7:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-08-01.mp4?v=20261214e",
    "ar:8:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-09-01.mp4?v=20261214e",
    "ar:9:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-10-01.mp4?v=20261214e",
    "ar:10:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-11-01.mp4?v=20261214e",
    "ar:11:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-12-01.mp4?v=20261214e",
    "ar:12:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-14-01.mp4?v=20261215a",
    "ar:13:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-13-01.mp4?v=20261215a",
    "ar:14:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-15-01.mp4?v=20261214e",
    "ar:15:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-16-01.mp4?v=20261214e",
    "ar:16:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-17-01.mp4?v=20261214e",
    "ar:17:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-18-01.mp4?v=20261214e",
    "ar:18:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-19-01.mp4?v=20261214e",
    "ar:21:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-23-01.mp4?v=20261214e",
    "ar:22:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-22-01.mp4?v=20261215a",
    "chem:0:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-01-01.mp4?v=20261214e",
    "chem:1:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-02-01.mp4?v=20261214e",
    "chem:3:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-04-01.mp4?v=20261214e",
    "chem:8:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-09-01.mp4?v=20261214e",
    "chem:9:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-10-01.mp4?v=20261214e",
    "chem:10:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-11-02.mp4?v=20261214e",
    "chem:11:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-12-01.mp4?v=20261214e",
    "chem:12:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-13-01.mp4?v=20261214e",
    "chem:13:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-14-02.mp4?v=20261214e",
    "chem:14:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-15-02.mp4?v=20261214e",
    "chem:15:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-16-01.mp4?v=20261214e",
    "chem:16:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-17-01.mp4?v=20261214e",
    "chem:17:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-18-02.mp4?v=20261214e",
    "chem:18:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-19-02.mp4?v=20261214e",
    "chem:19:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-20-02.mp4?v=20261214e",
    "chem:20:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-21-01.mp4?v=20261214e",
    "chem:21:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-22-01.mp4?v=20261214e",
    "chem:22:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-23-01.mp4?v=20261214e",
    "chem:23:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-24-01.mp4?v=20261214e",
    "chem:24:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-25-02.mp4?v=20261214e",
    "chem:25:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-26-02.mp4?v=20261214e",
    "de2:0:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/de-01-01.mp4?v=20261214e",
    "de2:1:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/de-02-01.mp4?v=20261214e",
    "de2:2:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/de-03-02.mp4?v=20261214e",
    "de2:3:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/de-04-02.mp4?v=20261214e",
    "en:0:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/en-01-01.mp4?v=20261214e",
    "en:1:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/en-02-01.mp4?v=20261214e",
    "en:2:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/en-03-01.mp4?v=20261214e",
    "en:3:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/en-04-01.mp4?v=20261214e",
    "en:4:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/en-05-01.mp4?v=20261214e",
    "en:5:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/en-06-01.mp4?v=20261214e",
    "en:6:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/en-07-01.mp4?v=20261214e",
    "en:7:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/en-08-01.mp4?v=20261214e",
    "en:8:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/en-09-01.mp4?v=20261214e",
    "en:9:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/en-10-01.mp4?v=20261214e",
    "en:10:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/en-11-01.mp4?v=20261214e",
    "en:11:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/en-12-01.mp4?v=20261214e",
    "en:12:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/en-13-01.mp4?v=20261214e",
    "en:13:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/en-14-01.mp4?v=20261214e",
    "en:14:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/en-15-01.mp4?v=20261214e",
    "fr2:0:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fr-01-01.mp4?v=20261214e",
    "fr2:1:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fr-02-01.mp4?v=20261214e",
    "fr2:2:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/fr-03-01.mp4?v=20261214e",
    "hist:0:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/hist-01-01.mp4?v=20261214e",
    "hist:1:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/hist-02-01.mp4?v=20261214e",
    "hist:8:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/hist-09-02.mp4?v=20261214e",
    "hist:9:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/hist-10-01.mp4?v=20261214e",
    "hist:10:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/hist-11-01.mp4?v=20261214e",
    "hist:11:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/hist-12-01.mp4?v=20261214e",
    "it2:0:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/it-01-01.mp4?v=20261214e",
    "it2:1:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/it-02-01.mp4?v=20261214e",
    "it2:2:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/it-03-01.mp4?v=20261214e",
    "math:0:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-01-01.mp4?v=20261214e",
    "math:1:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-02-01.mp4?v=20261214e",
    "math:2:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-03-01.mp4?v=20261214e",
    "math:3:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-04-01.mp4?v=20261214e",
    "math:4:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-05-01.mp4?v=20261214e",
    "math:5:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-06-01.mp4?v=20261214e",
    "math:6:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-07-01.mp4?v=20261214e",
    "math:8:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-09-01.mp4?v=20261214e",
    "math:9:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-10-01.mp4?v=20261214e",
    "math:10:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-11-01.mp4?v=20261214e",
    "math:11:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-12-01.mp4?v=20261214e",
    "math:15:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-16-01.mp4?v=20261214e",
    "math:18:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-19-01.mp4?v=20261214e",
    "math:19:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-20-01.mp4?v=20261214e",
    "math:20:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-21-01.mp4?v=20261214e",
    "math:21:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-22-02.mp4?v=20261214e",
    "mgmt:0:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/mgmt-01-01.mp4?v=20261214e",
    "mgmt:1:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/mgmt-02-01.mp4?v=20261214e",
    "mgmt:2:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/mgmt-03-01.mp4?v=20261214e",
    "mgmt:3:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/mgmt-04-01.mp4?v=20261214e",
    "phy:0:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-01-01.mp4?v=20261214e",
    "phy:1:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-02-01.mp4?v=20261214e",
    "phy:2:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-03-01.mp4?v=20261214e",
    "phy:3:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-04-01.mp4?v=20261214e",
    "phy:4:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-05-01.mp4?v=20261214e",
    "phy:5:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-06-01.mp4?v=20261214e",
    "phy:6:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-07-01.mp4?v=20261214e",
    "phy:7:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-08-01.mp4?v=20261214e",
    "phy:8:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-09-01.mp4?v=20261214e",
    "phy:9:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-10-01.mp4?v=20261214e",
    "phy:10:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-11-01.mp4?v=20261214e",
    "phy:11:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-12-01.mp4?v=20261214e",
    "phy:12:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-13-01.mp4?v=20261214e",
    "phy:13:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-14-01.mp4?v=20261214e",
    "phy:14:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-15-01.mp4?v=20261214e",
    "phy:15:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-16-01.mp4?v=20261214e",
    "phy:16:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-17-01.mp4?v=20261214e",
    "phy:17:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-18-01.mp4?v=20261214e",
    "phy:18:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-19-01.mp4?v=20261214e",
    "prog:0:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/prog-01-01.mp4?v=20261214e",
    "prog:1:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/prog-02-01.mp4?v=20261214e",
    "prog:2:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/prog-03-01.mp4?v=20261214e",
    "prog:3:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/prog-04-01.mp4?v=20261214e",
    "prog:4:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/prog-05-02.mp4?v=20261214e",
    "prog:6:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/prog-07-02.mp4?v=20261214e",
    "prog:7:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/prog-08-02.mp4?v=20261214e",
    "prog:8:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/prog-09-01.mp4?v=20261214e",
    "prog:9:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/prog-10-01.mp4?v=20261214e",
    "psych:0:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/psych-01-01.mp4?v=20261214e",
    "psych:1:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/psych-02-01.mp4?v=20261214e",
    "psych:2:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/psych-03-01.mp4?v=20261214e",
    "psych:3:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/psych-04-01.mp4?v=20261214e",
    "psych:4:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/psych-05-01.mp4?v=20261214e",
    "psych:8:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/psych-09-01.mp4?v=20261214e",
    "psych:9:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/psych-10-01.mp4?v=20261214e",
    "math:7:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-08-02.mp4?v=20261214e",
    "math:16:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-17-03.mp4?v=20261214e",
    "math:17:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-18-03.mp4?v=20261214e",
    "psych:5:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/psych-06-02.mp4?v=20261214e",
    "psych:6:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/psych-07-02.mp4?v=20261214e",
    "hist:2:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/hist-03-02.mp4?v=20261214e",
    "hist:3:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/hist-04-02.mp4?v=20261214e",
    "hist:4:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/hist-05-02.mp4?v=20261214e",
    "hist:6:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/hist-07-02.mp4?v=20261214e",
    "hist:7:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/hist-08-02.mp4?v=20261214e",
    "hist:5:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/hist-06-02.mp4?v=20261214e",
    "en:15:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/eng-16-02.mp4?v=20261214e",
    "en:16:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/eng-17-02.mp4?v=20261214e",
    "en:17:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/eng-18-02.mp4?v=20261214e",
    "en:18:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/eng-19-02.mp4?v=20261214e",
    "en:19:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/eng-20-01.mp4?v=20261214e",
    "en:20:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/eng-21-01.mp4?v=20261214e",
    "en:21:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/eng-22-01.mp4?v=20261214e",
    "mgmt:4:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/mgmt-05-02.mp4?v=20261214e",
    "mgmt:5:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/mgmt-06-02.mp4?v=20261214e",
    "phy:19:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-20-02.mp4?v=20261214e",
    "phy:20:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-21-02.mp4?v=20261214e",
    "math:12:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-13-02.mp4?v=20261214e",
    "ar:19:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-20-02.mp4?v=20261214e",
    "ar:20:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-21-02.mp4?v=20261214e",
    "chem:2:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-03-02.mp4?v=20261214e",
    "acc:3:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-04-02.mp4?v=20261214e",
    "math:13:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-14-02.mp4?v=20261214e",
    "math:14:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-15-02.mp4?v=20261214e",
    "phy:21:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-22-02.mp4?v=20261214e",
    "acc:4:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-05-02.mp4?v=20261214e",
    "acc:5:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-06-02.mp4?v=20261214e",
    "acc:6:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-07-02.mp4?v=20261214e",
    "acc:7:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-08-02.mp4?v=20261214e",
    "acc:8:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-09-02.mp4?v=20261214e",
    "chem:4:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-05-02.mp4?v=20261214e",
    "mgmt:6:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/mgmt-07-02.mp4?v=20261214e",
    "mgmt:7:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/mgmt-08-02.mp4?v=20261214e",
    "phy:22:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/phy-23-02.mp4?v=20261214e",
    "prog:5:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/prog-06-02.mp4?v=20261214e",
    "chem:5:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-06-02.mp4?v=20261214e",
    "prog:10:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/prog-11-02.mp4?v=20261214e",
    "chem:6:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-07-02.mp4?v=20261214e",
    "acc:9:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-10-02.mp4?v=20261214e",
    "psych:7:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/psych-08-02.mp4?v=20261214e",
    "chem:7:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/chem-08-02.mp4?v=20261214e",
    "prog:11:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/prog-12-02.mp4?v=20261214e",
    "prog:12:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/prog-13-02.mp4?v=20261214e",
    "prog:13:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/prog-14-02.mp4?v=20261214e",
    "ar:2:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-03-02.mp4?v=20261214e",
    "ar:3:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/ar-04-02.mp4?v=20261214e",
    "mgmt:10:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/mgmt-11-02.mp4?v=20261214e",
    "acc:17:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-18-02.mp4?v=20261214e",
    "mgmt:11:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/mgmt-12-02.mp4?v=20261214e",
    "acc:25:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-26-02.mp4?v=20261214e",
    "mgmt:8:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/mgmt-09-02.mp4?v=20261214e",
    "mgmt:9:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/mgmt-10-02.mp4?v=20261214e",
    "mgmt:12:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/mgmt-13-02.mp4?v=20261214e",
    "acc:26:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-27-02.mp4?v=20261214e",
    "acc:20:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-21-02.mp4?v=20261214e",
    "acc:21:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-22-02.mp4?v=20261214e",
    "acc:22:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-23-02.mp4?v=20261214e",
    "acc:23:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-24-02.mp4?v=20261214e",
    "acc:24:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-25-02.mp4?v=20261214e",
    "acc:10:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-11-03.mp4?v=20261214e",
    "mgmt:13:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/mgmt-14-02.mp4?v=20261214e",
    "mgmt:14:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/mgmt-15-02.mp4?v=20261214e",
    "mgmt:15:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/mgmt-16-02.mp4?v=20261214e",
    "math:22:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/math-23-02.mp4?v=20261214e",
    "acc:27:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-28-02.mp4?v=20261214e",
    "acc:28:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-29-02.mp4?v=20261214e",
    "acc:29:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-30-02.mp4?v=20261214e",
    "acc:30:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/acc-31-02.mp4?v=20261214e",
    "psych:10:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/psych-11-02.mp4?v=20261214e",
    "psych:11:0": "https://github.com/sharafm381-bot/merakmeen-media/releases/download/media/psych-12-02.mp4?v=20261214e",
  };

  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function short(t) {
    var s = String(t).replace(/\s+/g, " ").replace(/[.،:؛]+$/, "");
    var w = s.split(" ");
    if (w.length > 7) s = w.slice(0, 7).join(" ") + "…";
    return s;
  }

  /* بنود الدرس بتتاخد من نقاط الملخص نفسها (مش من تأليفنا) */
  function partsFor(L, lessonId, skey) {
    var pts = (L.points || []).filter(function (p) {
      return !/^سؤال الدرس/.test(String(p));
    });
    var max = (skey !== undefined && VIDEOS[skey + ":" + lessonId + ":3"]) ? 4 : 3;
    var out = [];
    for (var i = 0; i < pts.length && out.length < max; i++) {
      out.push({ t: short(pts[i]), from: i });
    }
    if (!out.length) out.push({ t: "فكرة الدرس", from: 0 });
    return out;
  }

  function html(s, L, lessonId) {
    var parts = partsFor(L, lessonId, s.key);
    var h = '<div class="mat-parts"><h4 class="parts-h">بنود الدرس</h4><ul class="parts-list">';
    parts.forEach(function (p, j) {
      var key = s.key + ":" + lessonId + ":" + j;
      var vid = VIDEOS[key] || null;
      h += '<li class="part" data-key="' + key + '">';
      h += '<button type="button" class="part-btn' + (vid ? "" : " is-off") + '" data-play="' + key + '"' +
           (vid ? ' data-src="' + vid + '"' : "") + '>';
      h += '<span class="part-ico" aria-hidden="true">' + (vid ? "▶" : "•") + "</span>";
      h += '<span class="part-t">' + esc(p.t) + "</span>";
      h += '<span class="part-tag">' + (vid ? "دقيقة واحدة" : "الفيديو لسه بيتعمل") + "</span>";
      h += "</button>";
      h += '<div class="part-player" hidden></div>';
      h += "</li>";
    });
    h += "</ul></div>";
    return h;
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-play]") : null;
    if (!btn) return;
    var li = btn.closest(".part");
    var box = li ? li.querySelector(".part-player") : null;
    if (!box) return;
    var src = btn.getAttribute("data-src");
    if (!src) {
      box.hidden = false;
      box.innerHTML = '<p class="part-soon">الفيديو ده لسه بيتعمل — هيتحط هنا وبيتشغل في الصفحة نفسها، مش في موقع تاني.</p>';
      return;
    }
    var cur = box.querySelector("video");
    if (cur) {
      if (cur.paused) cur.play(); else cur.pause();
      return;
    }
    box.hidden = false;
    box.innerHTML = "";
    var v = document.createElement("video");
    v.className = "part-video";
    v.controls = true;
    v.playsInline = true;
    v.preload = "metadata";
    v.setAttribute("playsinline", "");
    var ssrc = document.createElement("source");
    ssrc.type = "video/mp4";
    ssrc.src = src;
    v.appendChild(ssrc);
    box.appendChild(v);
    var cap = document.createElement("p");
    cap.className = "part-cap";
    cap.textContent = "فيديو دقيقة — الشرح مبني على كتاب الطالب الرسمي. تصميم ميدو.";
    box.appendChild(cap);
    v.play().catch(function () {});
  });

  return { html: html, partsFor: partsFor, videos: VIDEOS };
})();
