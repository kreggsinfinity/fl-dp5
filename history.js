// Daily Video History Log & Topic Registry
const PODCAST_HISTORY = [
  {
    "episode": 1,
    "topic": "The Cognitive Traps We Fall Into: Navigating Bias for Smarter Decisions",
    "date": "2026-10-15T18:40:27.346675",
    "duration_sec": 1324.41,
    "duration_min": 22.07,
    "video_file": "podcast_ep1_20261015_182743.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 2,
    "topic": "The Art of Persuasion: Unpacking Rhetoric and Influence in Everyday Discourse",
    "date": "2026-10-16T18:38:02.230482",
    "duration_sec": 1390.2,
    "duration_min": 23.17,
    "video_file": "podcast_ep2_20261016_181441.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 3,
    "topic": "The Psychology of Storytelling: How Narratives Shape Our Beliefs and Learning",
    "date": "2026-10-17T17:44:40.190782",
    "duration_sec": 1418.11,
    "duration_min": 23.64,
    "video_file": "podcast_ep3_20261017_172354.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 4,
    "topic": "The Architecture of Argument: Constructing Persuasive Reasoning in Complex Debates",
    "date": "2026-10-18T17:40:54.462799",
    "duration_sec": 1438.63,
    "duration_min": 23.98,
    "video_file": "podcast_ep4_20261018_172807.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 5,
    "topic": "The Unseen Architecture of Habit: Rewiring Your Brain for Lasting Change",
    "date": "2026-10-19T20:22:09.006293",
    "duration_sec": 1337.86,
    "duration_min": 22.3,
    "video_file": "podcast_ep5_20261019_200233.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 6,
    "topic": "The Language of Learning: How We Acquire Knowledge and Wisdom",
    "date": "2026-10-20T18:55:45.955743",
    "duration_sec": 1421.78,
    "duration_min": 23.7,
    "video_file": "podcast_ep6_20261020_183513.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 7,
    "topic": "The Nuances of 'Why': Unpacking Motivation and Intent in Language",
    "date": "2026-10-21T19:10:33.028614",
    "duration_sec": 1457.83,
    "duration_min": 24.3,
    "video_file": "podcast_ep7_20261021_184820.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 8,
    "topic": "The Subtle Art of Intellectual Humility: Embracing Uncertainty for Deeper Understanding",
    "date": "2026-10-22T18:54:00.533093",
    "duration_sec": 1378.06,
    "duration_min": 22.97,
    "video_file": "podcast_ep8_20261022_184113.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 9,
    "topic": "The Lexicon of Empathy: Decoding Emotional Language for Deeper Human Connection",
    "date": "2026-10-23T18:55:36.692496",
    "duration_sec": 1475.35,
    "duration_min": 24.59,
    "video_file": "podcast_ep9_20261023_183346.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 10,
    "topic": "The Architecture of Understanding: Deconstructing Complex Ideas and Communicating Them Clearly",
    "date": "2026-10-24T17:58:52.519677",
    "duration_sec": 1448.04,
    "duration_min": 24.13,
    "video_file": "podcast_ep10_20261024_173126.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 11,
    "topic": "The Paradox of Choice: Navigating Decision Paralysis with Cognitive Agility",
    "date": "2026-10-25T18:07:32.283663",
    "duration_sec": 1434.89,
    "duration_min": 23.91,
    "video_file": "podcast_ep11_20261025_174357.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 12,
    "topic": "The Eloquence of Silence: Mastering the Power of Pause in Communication",
    "date": "2026-10-26T20:22:08.962210",
    "duration_sec": 1394.09,
    "duration_min": 23.23,
    "video_file": "podcast_ep12_20261026_200225.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 13,
    "topic": "The Spectrum of Certainty: Articulating Beliefs and Navigating Doubt in English",
    "date": "2026-10-27T20:01:41.623755",
    "duration_sec": 1526.88,
    "duration_min": 25.45,
    "video_file": "podcast_ep13_20261027_193155.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 14,
    "topic": "The Art of Nuance: Mastering Subtlety in English Expression",
    "date": "2026-10-28T20:06:48.608284",
    "duration_sec": 1381.8,
    "duration_min": 23.03,
    "video_file": "podcast_ep14_20261028_194241.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 15,
    "topic": "Beyond the Surface: Mastering Linguistic Precision for Deeper Meaning",
    "date": "2026-10-29T20:06:25.693262",
    "duration_sec": 1436.93,
    "duration_min": 23.95,
    "video_file": "podcast_ep15_20261029_194439.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 16,
    "topic": "The Art of Framing: How Word Choice Shapes Reality and Reasoning",
    "date": "2026-10-30T19:53:45.469323",
    "duration_sec": 1404.21,
    "duration_min": 23.4,
    "video_file": "podcast_ep16_20261030_193356.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 17,
    "topic": "The Semantic Dance: Mastering the Art of Precise Language for Persuasive Discourse",
    "date": "2026-10-31T19:01:43.779555",
    "duration_sec": 1491.05,
    "duration_min": 24.85,
    "video_file": "podcast_ep17_20261031_184025.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 18,
    "topic": "The Psychology of 'Saying No': Mastering Assertiveness and Boundary Setting in English",
    "date": "2026-11-01T19:22:27.731909",
    "duration_sec": 1480.03,
    "duration_min": 24.67,
    "video_file": "podcast_ep18_20261101_190147.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 19,
    "topic": "The Subtle Art of Constructive Disagreement: Articulating Dissent with Grace and Impact",
    "date": "2026-11-02T23:10:04.126346",
    "duration_sec": 1357.92,
    "duration_min": 22.63,
    "video_file": "podcast_ep19_20261102_225025.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 20,
    "topic": "The Architecture of Interpretation: Deconstructing Meaning Beyond the Literal",
    "date": "2026-11-03T20:54:50.934694",
    "duration_sec": 1401.0,
    "duration_min": 23.35,
    "video_file": "podcast_ep20_20261103_203404.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 21,
    "topic": "The Metaphorical Mind: Unlocking Deeper Meaning with Figurative Language",
    "date": "2026-11-04T21:14:34.411857",
    "duration_sec": 1368.69,
    "duration_min": 22.81,
    "video_file": "podcast_ep21_20261104_205259.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 22,
    "topic": "The Sculptor's Tongue: Crafting Precise Arguments with Verbs and Adjectives",
    "date": "2026-11-05T21:30:34.092595",
    "duration_sec": 1391.11,
    "duration_min": 23.19,
    "video_file": "podcast_ep22_20261105_211016.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 23,
    "topic": "The Art of Intellectual Curiosity: Fueling Deeper Learning Through Questioning",
    "date": "2026-11-06T20:48:11.505435",
    "duration_sec": 1444.7,
    "duration_min": 24.08,
    "video_file": "podcast_ep23_20261106_202943.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 24,
    "topic": "The Eloquent Architect: Building Compelling Narratives with Precise Sentence Structures",
    "date": "2026-11-07T19:16:44.936503",
    "duration_sec": 1422.31,
    "duration_min": 23.71,
    "video_file": "podcast_ep24_20261107_185729.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 25,
    "topic": "The Cognitive Architect: Building Bridges of Understanding with Precise Language",
    "date": "2026-11-08T19:11:53.142674",
    "duration_sec": 1335.6,
    "duration_min": 22.26,
    "video_file": "podcast_ep25_20261108_185633.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 26,
    "topic": "The Art of Elegant Evasion: Mastering Polite Refusal and Deflection in English",
    "date": "2026-11-09T23:47:55.591941",
    "duration_sec": 1489.37,
    "duration_min": 24.82,
    "video_file": "podcast_ep26_20261109_233013.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 27,
    "topic": "The Alchemy of Analogies: Transforming Abstract Ideas into Vivid Understanding",
    "date": "2026-11-10T21:09:21.538771",
    "duration_sec": 1359.86,
    "duration_min": 22.66,
    "video_file": "podcast_ep27_20261110_205619.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 28,
    "topic": "The Unseen Architecture of Persuasion: Subtle Language Techniques for Impactful Communication",
    "date": "2026-11-11T21:46:17.850478",
    "duration_sec": 1412.81,
    "duration_min": 23.55,
    "video_file": "podcast_ep28_20261111_212906.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 29,
    "topic": "The Art of the Implied: Mastering Subtext and Unspoken Meaning in English",
    "date": "2026-11-12T21:45:18.957000",
    "duration_sec": 1354.97,
    "duration_min": 22.58,
    "video_file": "podcast_ep29_20261112_213158.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 30,
    "topic": "The Lexicon of Influence: Mastering Persuasive Diction Beyond Rhetoric",
    "date": "2026-11-13T21:12:44.477548",
    "duration_sec": 1360.46,
    "duration_min": 22.67,
    "video_file": "podcast_ep30_20261113_205643.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 31,
    "topic": "The Grammar of Gratitude: Expressing Appreciation with Depth and Nuance",
    "date": "2026-11-14T19:41:42.437177",
    "duration_sec": 1452.74,
    "duration_min": 24.21,
    "video_file": "podcast_ep31_20261114_192038.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 32,
    "topic": "The Architecture of Insight: Deconstructing 'Aha!' Moments and Cultivating Epiphanies",
    "date": "2026-11-15T20:08:36.864954",
    "duration_sec": 1373.66,
    "duration_min": 22.89,
    "video_file": "podcast_ep32_20261115_195317.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 33,
    "topic": "The Cognitive Cartographer: Mapping Complex Ideas with Precision Language",
    "date": "2026-11-16T23:44:16.823645",
    "duration_sec": 1335.58,
    "duration_min": 22.26,
    "video_file": "podcast_ep33_20261116_232804.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 34,
    "topic": "The Architecture of Anticipation: Mastering the Art of Foreshadowing in Thought and Speech",
    "date": "2026-11-17T22:51:26.131050",
    "duration_sec": 1369.49,
    "duration_min": 22.82,
    "video_file": "podcast_ep34_20261117_223125.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 35,
    "topic": "The Architecture of Argument: Building Persuasive Reasoning in English",
    "date": "2026-11-18T22:48:11.154487",
    "duration_sec": 1359.05,
    "duration_min": 22.65,
    "video_file": "podcast_ep35_20261118_223303.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 36,
    "topic": "The Rhetoric of Resilience: How Language Shapes Our Ability to Bounce Back",
    "date": "2026-11-19T22:42:04.378485",
    "duration_sec": 1450.94,
    "duration_min": 24.18,
    "video_file": "podcast_ep36_20261119_222058.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 37,
    "topic": "The Cognitive Compass: Navigating Moral Dilemmas with Precise Language",
    "date": "2026-11-20T22:10:55.657322",
    "duration_sec": 1399.78,
    "duration_min": 23.33,
    "video_file": "podcast_ep37_20261120_215443.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 38,
    "topic": "The Labyrinth of Logic: Navigating Fallacies and Crafting Sound Reasoning",
    "date": "2026-11-21T20:58:59.240197",
    "duration_sec": 1494.91,
    "duration_min": 24.92,
    "video_file": "podcast_ep38_20261121_203711.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 39,
    "topic": "The Symphony of Subtext: Conducting Meaning Beyond the Words",
    "date": "2026-11-22T21:04:26.619607",
    "duration_sec": 1409.76,
    "duration_min": 23.5,
    "video_file": "podcast_ep39_20261122_204649.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 40,
    "topic": "The Art of Constructive Doubt: Cultivating Critical Thinking Through Questioning Beliefs",
    "date": "2026-11-24T02:02:18.840001",
    "duration_sec": 1397.54,
    "duration_min": 23.29,
    "video_file": "podcast_ep40_20261124_014625.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 41,
    "topic": "The Architecture of Empathy: Building Bridges of Understanding Through Linguistic Resonance",
    "date": "2026-11-24T23:53:17.684887",
    "duration_sec": 1416.38,
    "duration_min": 23.61,
    "video_file": "podcast_ep41_20261124_233436.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 42,
    "topic": "The Cognitive Sculptor: Shaping Ideas with Precise Verbs and Vivid Adjectives",
    "date": "2026-11-25T23:33:10.882154",
    "duration_sec": 1463.33,
    "duration_min": 24.39,
    "video_file": "podcast_ep42_20261125_231200.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 43,
    "topic": "The Cognitive Canvas: Painting Vivid Ideas with Figurative Language",
    "date": "2026-11-26T23:28:27.595753",
    "duration_sec": 1353.69,
    "duration_min": 22.56,
    "video_file": "podcast_ep43_20261126_230839.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 44,
    "topic": "The Art of Intellectual Humility: Embracing Uncertainty in Language",
    "date": "2026-11-27T23:05:20.899622",
    "duration_sec": 1411.75,
    "duration_min": 23.53,
    "video_file": "podcast_ep44_20261127_224933.mp4",
    "platform": "None"
  },
  {
    "episode": 45,
    "topic": "The Nuance Navigator: Mastering Subtlety in Expressing Disagreement",
    "date": "2026-11-28T22:05:13.805479",
    "duration_sec": 1434.82,
    "duration_min": 23.91,
    "video_file": "podcast_ep45_20261128_214915.mp4",
    "platform": "None"
  },
  {
    "episode": 46,
    "topic": "The Cognitive Forge: Shaping Your Inner Monologue for Resilience and Clarity",
    "date": "2026-11-29T22:12:26.378548",
    "duration_sec": 1396.85,
    "duration_min": 23.28,
    "video_file": "podcast_ep46_20261129_215251.mp4",
    "platform": "None"
  },
  {
    "episode": 47,
    "topic": "The Echo Chamber Effect: Navigating Diverse Perspectives Beyond Your Own Bubble",
    "date": "2026-12-01T05:03:50.842801",
    "duration_sec": 1426.75,
    "duration_min": 23.78,
    "video_file": "podcast_ep47_20261201_045013.mp4",
    "platform": "None"
  },
  {
    "episode": 48,
    "topic": "The Art of Unlearning: Releasing Cognitive Baggage for Intellectual Growth",
    "date": "2026-12-02T12:48:54.772124",
    "duration_sec": 1396.13,
    "duration_min": 23.27,
    "video_file": "podcast_ep48_20261202_123612.mp4",
    "platform": "None"
  },
  {
    "episode": 49,
    "topic": "Why We Make Irrational Decisions",
    "date": "2026-12-03T16:56:42.704057",
    "duration_sec": 1442.64,
    "duration_min": 24.04,
    "video_file": "podcast_ep49_20261203_164356.mp4",
    "platform": "None"
  },
  {
    "episode": 50,
    "topic": "The Architect of Attention: Mastering the Art of Focused Listening in a Distracted World",
    "date": "2026-12-04T22:21:59.790841",
    "duration_sec": 1455.58,
    "duration_min": 24.26,
    "video_file": "podcast_ep50_20261204_220600.mp4",
    "platform": "None"
  },
  {
    "episode": 51,
    "topic": "The Art of Intellectual Agility: Adapting Your Language to Shifting Perspectives",
    "date": "2026-12-05T22:15:19.624791",
    "duration_sec": 1517.3,
    "duration_min": 25.29,
    "video_file": "podcast_ep51_20261205_215814.mp4",
    "platform": "None"
  },
  {
    "episode": 52,
    "topic": "The Cognitive Tapestry: Weaving Nuance and Precision into Everyday English",
    "date": "2026-12-06T22:11:56.862076",
    "duration_sec": 1367.86,
    "duration_min": 22.8,
    "video_file": "podcast_ep52_20261206_215948.mp4",
    "platform": "None"
  },
  {
    "episode": 53,
    "topic": "The Cognitive Chameleon: Adapting Your Language for Maximum Impact",
    "date": "2026-12-08T03:57:49.184328",
    "duration_sec": 1427.04,
    "duration_min": 23.78,
    "video_file": "podcast_ep53_20261208_034126.mp4",
    "platform": "None"
  },
  {
    "episode": 54,
    "topic": "The Architecture of Ambiguity: Navigating Nuance and Intent in English",
    "date": "2026-12-09T01:11:27.509996",
    "duration_sec": 1338.31,
    "duration_min": 22.31,
    "video_file": "podcast_ep54_20261209_005326.mp4",
    "platform": "None"
  },
  {
    "episode": 55,
    "topic": "The Narrative Architect: Crafting Compelling Personal Stories for Deeper Connection",
    "date": "2026-12-10T05:27:02.742723",
    "duration_sec": 1314.58,
    "duration_min": 21.91,
    "video_file": "podcast_ep55_20261210_050925.mp4",
    "platform": "None"
  },
  {
    "episode": 56,
    "topic": "The Art of Meaningful Conversation",
    "date": "2026-12-11T07:34:29.716781",
    "duration_sec": 1470.6,
    "duration_min": 24.51,
    "video_file": "podcast_ep56_20261211_071311.mp4",
    "platform": "None"
  },
  {
    "episode": 57,
    "topic": "The Architect of Acknowledgment: Mastering the Art of Validation in Dialogue",
    "date": "2026-12-12T07:27:47.437866",
    "duration_sec": 1370.57,
    "duration_min": 22.84,
    "video_file": "podcast_ep57_20261212_070913.mp4",
    "platform": "None"
  },
  {
    "episode": 58,
    "topic": "The Art of the Unsaid: Mastering the Power of Implied Meaning in Intellectual Discourse",
    "date": "2026-12-13T05:55:48.978945",
    "duration_sec": 1350.91,
    "duration_min": 22.52,
    "video_file": "podcast_ep58_20261213_054106.mp4",
    "platform": "None"
  },
  {
    "episode": 59,
    "topic": "The Art of the Intellectual Pivot: Gracefully Shifting Perspectives in Conversation",
    "date": "2026-12-14T05:24:05.702388",
    "duration_sec": 1423.39,
    "duration_min": 23.72,
    "video_file": "podcast_ep59_20261214_051116.mp4",
    "platform": "None"
  },
  {
    "episode": 60,
    "topic": "The Art of the Intellectual Tightrope: Balancing Certainty and Doubt in Your Arguments",
    "date": "2026-12-15T11:49:51.128174",
    "duration_sec": 1374.17,
    "duration_min": 22.9,
    "video_file": "podcast_ep60_20261215_113521.mp4",
    "platform": "None"
  },
  {
    "episode": 61,
    "topic": "The Lexical Alchemist: Transmuting Complex Thoughts into Elegant English",
    "date": "2026-12-16T07:22:26.191021",
    "duration_sec": 1384.87,
    "duration_min": 23.08,
    "video_file": "podcast_ep61_20261216_070511.mp4",
    "platform": "None"
  },
  {
    "episode": 62,
    "topic": "The Cognitive Cartographer's Compass: Navigating the Nuances of 'Why'",
    "date": "2026-12-17T19:24:54.566179",
    "duration_sec": 1407.86,
    "duration_min": 23.46,
    "video_file": "podcast_ep62_20261217_191117.mp4",
    "platform": "None"
  },
  {
    "episode": 63,
    "topic": "The Cognitive Aligner: Harmonizing Thought, Language, and Action for Authentic Expression",
    "date": "2026-12-18T19:27:08.671306",
    "duration_sec": 1327.3,
    "duration_min": 22.12,
    "video_file": "podcast_ep63_20261218_190756.mp4",
    "platform": "None"
  },
  {
    "episode": 64,
    "topic": "The Cognitive Cartographer: Mapping the Terrain of 'What If' for Proactive Decision-Making",
    "date": "2026-12-19T18:55:12.756617",
    "duration_sec": 1409.26,
    "duration_min": 23.49,
    "video_file": "podcast_ep64_20261219_183944.mp4",
    "platform": "None"
  },
  {
    "episode": 65,
    "topic": "Books That Reshape How We Think",
    "date": "2026-12-20T19:01:20.671622",
    "duration_sec": 1440.24,
    "duration_min": 24.0,
    "video_file": "podcast_ep65_20261220_184123.mp4",
    "platform": "None"
  },
  {
    "episode": 66,
    "topic": "The Cognitive Architect: Building Persuasive Arguments with Precision and Purpose",
    "date": "2026-12-21T22:30:13.954269",
    "duration_sec": 1396.2,
    "duration_min": 23.27,
    "video_file": "podcast_ep66_20261221_221047.mp4",
    "platform": "None"
  },
  {
    "episode": 67,
    "topic": "The Eloquence of Silence: Mastering the Power of Pauses and Pauses for Deeper Understanding",
    "date": "2026-12-22T20:44:10.565183",
    "duration_sec": 1386.14,
    "duration_min": 23.1,
    "video_file": "podcast_ep67_20261222_202852.mp4",
    "platform": "None"
  },
  {
    "episode": 68,
    "topic": "The Linguistic Leverage: Mastering the Art of Strategic Questioning for Insight",
    "date": "2026-12-23T20:22:36.470298",
    "duration_sec": 1361.62,
    "duration_min": 22.69,
    "video_file": "podcast_ep68_20261223_200322.mp4",
    "platform": "None"
  },
  {
    "episode": 69,
    "topic": "The Cognitive Compass: Navigating the Labyrinth of 'Why' with Precision",
    "date": "2026-12-24T20:21:36.745501",
    "duration_sec": 1509.58,
    "duration_min": 25.16,
    "video_file": "podcast_ep69_20261224_200537.mp4",
    "platform": "None"
  },
  {
    "episode": 70,
    "topic": "The Cognitive Alchemist: Transmuting Ephemeral Ideas into Concrete Communication",
    "date": "2026-12-25T20:14:20.417908",
    "duration_sec": 1336.41,
    "duration_min": 22.27,
    "video_file": "podcast_ep70_20261225_195922.mp4",
    "platform": "None"
  },
  {
    "episode": 71,
    "topic": "The Semantic Architect: Constructing Meaning with Prepositional Precision",
    "date": "2026-12-26T19:20:09.950044",
    "duration_sec": 1342.01,
    "duration_min": 22.37,
    "video_file": "podcast_ep71_20261226_185906.mp4",
    "platform": "None"
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = PODCAST_HISTORY; }
if (typeof window !== 'undefined') { window.PODCAST_HISTORY = PODCAST_HISTORY; }
