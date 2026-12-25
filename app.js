const words = [
  // 第一课
  {term:'digital marketing',pron:'工作领域',meaning:'数字营销；线上推广',example:'I work in digital marketing for a cosmetics brand.',translation:'我在一个美妆品牌做数字营销。',category:'工作与求职'},
  {term:'I’m still working at the same company',pron:'完整句型',meaning:'我还在同一家公司工作',example:'I’m still working at the same company, but I’m exploring new opportunities.',translation:'我还在同一家公司工作，不过也在了解新的机会。',category:'工作与求职'},
  {term:'work with KOLs',pron:'常用搭配',meaning:'和 KOL 合作',example:'I work with KOLs to promote new products.',translation:'我和 KOL 合作推广新品。',category:'工作与求职'},
  {term:'promote',pron:'动词',meaning:'推广；宣传',example:'We use social media to promote the new product.',translation:'我们用社交媒体推广这款新品。',category:'工作与求职'},
  {term:'promotion',pron:'名词',meaning:'推广；促销活动',example:'We planned a promotion for the product launch.',translation:'我们为新品上市策划了一次推广活动。',category:'工作与求职'},
  {term:'review content',pron:'工作表达',meaning:'审核 / 查看内容',example:'I review their content before it goes online.',translation:'内容上线前，我会先检查一下。',category:'工作与求职'},
  {term:'analyze campaign data',pron:'工作表达',meaning:'分析推广数据',example:'I analyze campaign data to see what worked.',translation:'我会分析推广数据，看看哪些做法有效。',category:'工作与求职'},
  {term:'domestic market',pron:'名词短语',meaning:'国内市场',example:'Most of my work is focused on the domestic market.',translation:'我的大部分工作都面向国内市场。',category:'工作与求职'},
  {term:'overseas opportunities',pron:'名词短语',meaning:'海外机会',example:'I’m exploring overseas opportunities in marketing.',translation:'我在了解海外的市场营销机会。',category:'工作与求职'},
  {term:'the cosmetics industry',pron:'名词短语',meaning:'美妆行业',example:'The cosmetics industry is changing quickly.',translation:'美妆行业变化很快。',category:'工作与求职'},
  {term:'the job market',pron:'名词短语',meaning:'就业市场',example:'The job market is quite challenging right now.',translation:'现在的就业市场挺有挑战。',category:'工作与求职'},
  {term:'the salary is getting lower',pron:'表达现状',meaning:'薪水正在变低',example:'The salary is getting lower, so I’m considering a change.',translation:'薪水越来越低，所以我在考虑做些改变。',category:'工作与求职'},
  {term:'a repetitive routine',pron:'名词短语',meaning:'重复的日常 / 工作流程',example:'The work can feel repetitive when every day is the same.',translation:'每天都一样时，工作会让人觉得重复。',category:'工作与求职'},
  {term:'business development',pron:'名词短语',meaning:'商务拓展；业务发展',example:'Business development often involves building new partnerships.',translation:'商务拓展通常包括建立新的合作关系。',category:'工作与求职'},
  {term:'an emotional person',pron:'形容词 + 名词',meaning:'一个情绪化的人',example:'She can be quite emotional when she is under pressure.',translation:'有压力时，她可能会比较情绪化。',category:'人物与感受'},
  {term:'a serious expression',pron:'名词短语',meaning:'严肃的表情',example:'The first thing I noticed was her serious expression.',translation:'我最先注意到的是她严肃的表情。',category:'人物与感受'},
  {term:'sound professional',pron:'系动词 + 形容词',meaning:'听起来很专业',example:'Her voice sounded calm and professional.',translation:'她的声音听起来沉着又专业。',category:'人物与感受'},
  {term:'feel nervous',pron:'动词搭配',meaning:'感到紧张',example:'I felt nervous because I wasn’t sure I would get the job.',translation:'我有些紧张，因为不确定自己能不能得到这份工作。',category:'人物与感受'},
  {term:'a low-energy person',pron:'名词短语',meaning:'精力不太充沛的人',example:'I’m a low-energy person, so I like a comfortable work environment.',translation:'我精力不太充沛，所以喜欢舒适的工作环境。',category:'人物与感受'},
  {term:'emotional support',pron:'名词短语',meaning:'情绪支持；情感支持',example:'My friends and I give each other emotional support.',translation:'我和朋友会互相给予情绪支持。',category:'人物与感受'},
  {term:'feel stressful',pron:'描述事情',meaning:'让人感到有压力',example:'The interview process can feel stressful.',translation:'面试过程可能会让人觉得有压力。',category:'人物与感受'},
  {term:'judge someone’s appearance',pron:'动词搭配',meaning:'评价某人的外表',example:'I don’t think it’s fair to judge someone by their appearance.',translation:'我觉得只凭外表评价一个人不太公平。',category:'人物与感受'},
  {term:'the first thing I noticed',pron:'叙事开头',meaning:'我最先注意到的事情',example:'The first thing I noticed about her was her voice.',translation:'我最先注意到的是她的声音。',category:'描述与叙事'},
  {term:'what struck me most',pron:'叙事句型',meaning:'最让我印象深刻的是……',example:'What struck me most was how calm she sounded.',translation:'最让我印象深刻的是她听起来很沉着。',category:'描述与叙事'},
  {term:'dim and quiet',pron:'形容词组合',meaning:'昏暗而安静的',example:'The interview room was dim and quiet.',translation:'面试的房间昏暗而安静。',category:'描述与叙事'},
  {term:'a strong smell of coffee',pron:'感官表达',meaning:'浓浓的咖啡香',example:'The room had a strong smell of coffee.',translation:'房间里有一股浓浓的咖啡香。',category:'描述与叙事'},
  {term:'fresh air',pron:'名词短语',meaning:'清新的空气',example:'After the rain, the air felt fresh.',translation:'雨后空气很清新。',category:'描述与叙事'},
  {term:'a flower-shaped design',pron:'复合形容词',meaning:'花朵形状的图案',example:'The barista made a flower-shaped design in the foam.',translation:'咖啡师在奶泡上做了一个花形图案。',category:'描述与叙事'},
  {term:'give me a calm vibe',pron:'口语表达',meaning:'给我一种平静的感觉',example:'The rainy street gives me a calm vibe.',translation:'雨中的街道给我一种平静的感觉。',category:'描述与叙事'},
  {term:'eventually',pron:'副词',meaning:'最后；最终',example:'Eventually, I got the job offer.',translation:'最后，我拿到了这份工作的 offer。',category:'描述与叙事'},
  {term:'although',pron:'连词',meaning:'尽管；虽然（后面不再加 but）',example:'Although I don’t drink coffee, this one looks delicious.',translation:'虽然我不喝咖啡，但这杯看起来很好喝。',category:'描述与叙事'},
  {term:'constellation',pron:'名词',meaning:'星座',example:'She asked me which constellation I was born under.',translation:'她问我出生时对应的星座是什么。',category:'人物与感受'},
  {term:'emotion',pron:'名词',meaning:'情绪；情感',example:'The story brought up a lot of emotions.',translation:'这个故事勾起了很多情绪。',category:'人物与感受'},

  // 第二课：偏好与比较
  {term:'I’d go with…',pron:'选择句型',meaning:'我会选择……',example:'I’d go with The Ordinary for this campaign.',translation:'这次活动我会选 The Ordinary。',category:'偏好与比较',lesson:2},
  {term:'What matters most to me is…',pron:'标准句型',meaning:'我最看重的是……',example:'What matters most to me is clear communication.',translation:'我最看重的是清晰沟通。',category:'偏好与比较',lesson:2},
  {term:'What I like about… is…',pron:'偏好句型',meaning:'我喜欢……的一点是……',example:'What I like about KOL B is her engaging content style.',translation:'我喜欢 KOL B 的一点是她的内容风格很有吸引力。',category:'偏好与比较',lesson:2},
  {term:'I prefer… because…',pron:'偏好 + 原因',meaning:'我更喜欢……因为……',example:'I prefer this brand because its message is clear.',translation:'我更喜欢这个品牌，因为它的信息很清晰。',category:'偏好与比较',lesson:2},
  {term:'I’d choose… over…',pron:'比较句型',meaning:'相比……我会选……',example:'I’d choose KOL B over KOL A for this launch.',translation:'这次新品发布，相比 KOL A，我会选 KOL B。',category:'偏好与比较',lesson:2},
  {term:'What appeals to me is…',pron:'偏好句型',meaning:'最吸引我的是……',example:'What appeals to me is its clear ingredient information.',translation:'最吸引我的是它清晰的成分信息。',category:'偏好与比较',lesson:2},
  {term:'I’m not a big fan of…',pron:'委婉表达',meaning:'我不是特别喜欢……',example:'I’m not a big fan of overly complicated videos.',translation:'我不太喜欢过于复杂的视频。',category:'偏好与比较',lesson:2},
  {term:'It doesn’t really work for me.',pron:'委婉表达',meaning:'它不太适合我／对我没什么用',example:'This product doesn’t really work for me.',translation:'这款产品不太适合我。',category:'偏好与比较',lesson:2},
  {term:'It’s not quite my style.',pron:'委婉表达',meaning:'这不完全是我的风格',example:'The packaging is beautiful, but it’s not quite my style.',translation:'包装很美，但不完全是我的风格。',category:'偏好与比较',lesson:2},
  {term:'I don’t think it’s the best fit for…',pron:'委婉判断',meaning:'我觉得它不是……的最佳选择',example:'I don’t think it’s the best fit for skincare beginners.',translation:'我觉得它不是护肤新手的最佳选择。',category:'偏好与比较',lesson:2},
  {term:'I see your point, but…',pron:'回应观点',meaning:'我理解你的看法，不过……',example:'I see your point, but reach matters more at this stage.',translation:'我理解你的看法，但现阶段触达更重要。',category:'偏好与比较',lesson:2},
  {term:'…matters more than…',pron:'比较句型',meaning:'……比……更重要',example:'For this campaign, reach matters more than technical depth.',translation:'这次活动里，触达比专业深度更重要。',category:'偏好与比较',lesson:2},
  {term:'It depends on the campaign goal.',pron:'营销口语',meaning:'这取决于活动目标',example:'It depends on the campaign goal and the target audience.',translation:'这取决于活动目标和目标受众。',category:'偏好与比较',lesson:2},
  {term:'affordable',pron:'形容词',meaning:'价格可负担的；比较有性价比的',example:'Luckin is more affordable than Starbucks.',translation:'瑞幸比星巴克更实惠。',category:'偏好与比较',lesson:2},

  // 第二课：营销与品牌
  {term:'target audience',pron:'营销名词',meaning:'目标受众',example:'My target audience would be people who are new to skincare.',translation:'我的目标受众是刚接触护肤的人。',category:'营销与品牌',lesson:2},
  {term:'campaign goal',pron:'营销名词',meaning:'营销活动目标',example:'Our campaign goal is to reach a wider audience.',translation:'我们的活动目标是触达更广泛的受众。',category:'营销与品牌',lesson:2},
  {term:'content style',pron:'营销名词',meaning:'内容风格',example:'The content style should be simple and educational.',translation:'内容风格应该简洁、有科普性。',category:'营销与品牌',lesson:2},
  {term:'brand fit',pron:'营销名词',meaning:'品牌契合度',example:'We need to consider brand fit before choosing a KOL.',translation:'选择 KOL 前，我们要考虑品牌契合度。',category:'营销与品牌',lesson:2},
  {term:'educational campaign',pron:'营销名词',meaning:'科普型营销活动',example:'I’d choose this brand for an educational campaign.',translation:'做科普活动时，我会选这个品牌。',category:'营销与品牌',lesson:2},
  {term:'reach a wider audience',pron:'营销搭配',meaning:'触达更广泛的受众',example:'KOL B can help us reach a wider audience.',translation:'KOL B 能帮助我们触达更广泛的受众。',category:'营销与品牌',lesson:2},
  {term:'reach out to someone',pron:'沟通搭配',meaning:'主动联系某人',example:'I’ll reach out to the creator to discuss the campaign.',translation:'我会主动联系这位创作者，讨论这次活动。',category:'营销与品牌',lesson:2},
  {term:'ingredient',pron:'产品名词',meaning:'成分；原料',example:'The video explains each ingredient in simple language.',translation:'视频用简单的语言解释每种成分。',category:'营销与品牌',lesson:2},
  {term:'skin barrier',pron:'护肤名词',meaning:'皮肤屏障',example:'A gentle routine can help protect the skin barrier.',translation:'温和的护肤流程有助于保护皮肤屏障。',category:'营销与品牌',lesson:2},
  {term:'strengthen the skin barrier',pron:'动词搭配',meaning:'强韧皮肤屏障',example:'The campaign explains how to strengthen the skin barrier.',translation:'这次活动讲解如何强韧皮肤屏障。',category:'营销与品牌',lesson:2},
  {term:'invite consumers',pron:'活动表达',meaning:'邀请消费者',example:'We can invite consumers to share their skincare routines.',translation:'我们可以邀请消费者分享自己的护肤流程。',category:'营销与品牌',lesson:2},
  {term:'clinical formulations',pron:'品牌表达',meaning:'临床配方；专业配方',example:'The brand is known for its clinical formulations.',translation:'这个品牌以其专业配方而闻名。',category:'营销与品牌',lesson:2},

  // 第二课：质地与感受
  {term:'skincare routine',pron:'护肤表达',meaning:'护肤流程',example:'She walked us through her skincare routine.',translation:'她向我们展示了自己的护肤流程。',category:'质地与感受',lesson:2},
  {term:'prep my skin for makeup',pron:'视频表达',meaning:'为化妆做好皮肤准备',example:'I prep my skin for makeup with a light moisturizer.',translation:'我用轻薄的保湿霜做妆前护肤。',category:'质地与感受',lesson:2},
  {term:'layer products',pron:'护肤搭配',meaning:'分层叠加护肤品',example:'I like to layer products from light to rich textures.',translation:'我喜欢按照从轻透到丰润的质地叠加产品。',category:'质地与感受',lesson:2},
  {term:'sink into the skin',pron:'护肤搭配',meaning:'被皮肤吸收',example:'The serum sinks into the skin quickly.',translation:'这款精华很快被皮肤吸收。',category:'质地与感受',lesson:2},
  {term:'dewy',pron:'妆感形容词',meaning:'水润有光泽的',example:'This moisturizer leaves my skin dewy.',translation:'这款保湿霜让我的皮肤看起来水润有光泽。',category:'质地与感受',lesson:2},
  {term:'glowy',pron:'妆感形容词',meaning:'有光泽的；透亮的',example:'She likes a natural, glowy finish.',translation:'她喜欢自然、有光泽的妆感。',category:'质地与感受',lesson:2},
  {term:'juicy',pron:'口语形容皮肤',meaning:'饱满水润的',example:'Her skin looks juicy and fresh.',translation:'她的皮肤看起来饱满水润、很清新。',category:'质地与感受',lesson:2},
  {term:'rich / creamy',pron:'质地形容词',meaning:'丰润的／乳霜般柔滑的',example:'I use a rich, creamy moisturizer in winter.',translation:'冬天我会用丰润柔滑的保湿霜。',category:'质地与感受',lesson:2},
  {term:'hydrated',pron:'皮肤状态',meaning:'水润的；水分充足的',example:'This toner makes my skin feel hydrated.',translation:'这款爽肤水让我的皮肤感觉水润。',category:'质地与感受',lesson:2},
  {term:'sheer',pron:'质地／妆感',meaning:'轻透的；不厚重的',example:'I prefer a sheer highlighter for everyday makeup.',translation:'日常妆容我更喜欢轻透的高光。',category:'质地与感受',lesson:2},
  {term:'sensitive / irritated',pron:'皮肤状态',meaning:'敏感的／受刺激的',example:'My skin can feel sensitive and irritated in winter.',translation:'冬天我的皮肤可能会敏感、受刺激。',category:'质地与感受',lesson:2},

  // 第二课：护肤
  {term:'cleanser',pron:'护肤 · 名词',meaning:'洁面产品',example:'I use a gentle cleanser every morning.',translation:'我每天早上用温和的洁面产品。',category:'护肤词汇',lesson:2},
  {term:'toner',pron:'护肤 · 名词',meaning:'爽肤水',example:'I apply toner after cleansing.',translation:'洁面后我会用爽肤水。',category:'护肤词汇',lesson:2},
  {term:'serum',pron:'护肤 · 名词',meaning:'精华液',example:'This serum has a lightweight texture.',translation:'这款精华质地轻薄。',category:'护肤词汇',lesson:2},
  {term:'moisturizer',pron:'护肤 · 名词',meaning:'保湿霜；润肤产品',example:'A moisturizer helps keep my skin hydrated.',translation:'保湿霜帮助我的皮肤保持水润。',category:'护肤词汇',lesson:2},
  {term:'face cream',pron:'护肤 · 名词',meaning:'面霜',example:'I use a richer face cream at night.',translation:'我晚上会用更丰润的面霜。',category:'护肤词汇',lesson:2},
  {term:'lotion',pron:'护肤 · 名词',meaning:'乳液；润肤露',example:'This lotion feels light on my skin.',translation:'这款乳液涂在皮肤上很轻盈。',category:'护肤词汇',lesson:2},
  {term:'eye cream',pron:'护肤 · 名词',meaning:'眼霜',example:'She applies eye cream around her eyes.',translation:'她会在眼周涂眼霜。',category:'护肤词汇',lesson:2},
  {term:'sunscreen',pron:'护肤 · 名词',meaning:'防晒霜',example:'I wear sunscreen when I go outside.',translation:'我出门时会涂防晒霜。',category:'护肤词汇',lesson:2},
  {term:'face mask',pron:'护肤 · 名词',meaning:'面膜（统称）',example:'I use a face mask once a week.',translation:'我每周敷一次面膜。',category:'护肤词汇',lesson:2},
  {term:'sheet mask',pron:'护肤 · 名词',meaning:'片状面膜',example:'This sheet mask feels cool and refreshing.',translation:'这片面膜感觉清凉、清爽。',category:'护肤词汇',lesson:2},
  {term:'exfoliator',pron:'护肤 · 名词',meaning:'去角质产品',example:'I use a gentle exfoliator once a week.',translation:'我每周用一次温和的去角质产品。',category:'护肤词汇',lesson:2},
  {term:'lip balm',pron:'护肤 · 名词',meaning:'润唇膏',example:'I keep a lip balm in my bag.',translation:'我包里会放一支润唇膏。',category:'护肤词汇',lesson:2},
  {term:'makeup remover',pron:'护肤 · 名词',meaning:'卸妆产品',example:'Use makeup remover before cleansing your face.',translation:'洁面前先用卸妆产品。',category:'护肤词汇',lesson:2},
  {term:'cleansing oil',pron:'护肤 · 名词',meaning:'卸妆油',example:'Cleansing oil removes my makeup easily.',translation:'卸妆油能轻松卸掉我的彩妆。',category:'护肤词汇',lesson:2},
  {term:'micellar water',pron:'护肤 · 名词',meaning:'胶束卸妆水；卸妆水',example:'I use micellar water to remove light makeup.',translation:'我用卸妆水卸淡妆。',category:'护肤词汇',lesson:2},

  // 第二课：彩妆
  {term:'foundation',pron:'彩妆 · 名词',meaning:'粉底',example:'Foundation is the first step in my base makeup.',translation:'粉底是我底妆的第一步。',category:'彩妆词汇',lesson:2},
  {term:'concealer',pron:'彩妆 · 名词',meaning:'遮瑕产品',example:'I use concealer under my eyes.',translation:'我会在眼下使用遮瑕。',category:'彩妆词汇',lesson:2},
  {term:'setting powder',pron:'彩妆 · 名词',meaning:'定妆散粉',example:'Setting powder helps my makeup stay in place.',translation:'定妆散粉帮助妆容更持久。',category:'彩妆词汇',lesson:2},
  {term:'pressed powder',pron:'彩妆 · 名词',meaning:'粉饼',example:'I carry pressed powder for touch-ups.',translation:'我会带粉饼补妆。',category:'彩妆词汇',lesson:2},
  {term:'blush',pron:'彩妆 · 名词',meaning:'腮红',example:'A little blush makes my face look fresher.',translation:'一点腮红让我的脸看起来更有气色。',category:'彩妆词汇',lesson:2},
  {term:'contour',pron:'彩妆 · 名词',meaning:'修容产品；修容',example:'She uses contour to define her cheekbones.',translation:'她用修容突出颧骨轮廓。',category:'彩妆词汇',lesson:2},
  {term:'highlighter',pron:'彩妆 · 名词',meaning:'高光产品',example:'This highlighter gives my skin a natural glow.',translation:'这款高光让我的皮肤有自然光泽。',category:'彩妆词汇',lesson:2},
  {term:'eyebrow pencil',pron:'彩妆 · 名词',meaning:'眉笔',example:'I use an eyebrow pencil to fill in my brows.',translation:'我用眉笔填补眉毛。',category:'彩妆词汇',lesson:2},
  {term:'eyeshadow',pron:'彩妆 · 名词',meaning:'眼影',example:'I prefer neutral eyeshadow for work.',translation:'上班时我更喜欢自然色系的眼影。',category:'彩妆词汇',lesson:2},
  {term:'eyeliner',pron:'彩妆 · 名词',meaning:'眼线笔；眼线产品',example:'She applies eyeliner along her upper lash line.',translation:'她沿着上睫毛根部画眼线。',category:'彩妆词汇',lesson:2},
  {term:'mascara',pron:'彩妆 · 名词',meaning:'睫毛膏',example:'Mascara makes my lashes look longer.',translation:'睫毛膏让我的睫毛看起来更长。',category:'彩妆词汇',lesson:2},
  {term:'lipstick',pron:'彩妆 · 名词',meaning:'口红；唇膏',example:'This lipstick feels creamy and comfortable.',translation:'这支口红质地柔滑，涂着很舒服。',category:'彩妆词汇',lesson:2},
  {term:'lip gloss',pron:'彩妆 · 名词',meaning:'唇彩；唇蜜',example:'Lip gloss gives my lips a glossy finish.',translation:'唇蜜让我的嘴唇更有光泽。',category:'彩妆词汇',lesson:2},
  {term:'lip tint',pron:'彩妆 · 名词',meaning:'染唇液；唇釉类显色产品',example:'I use a lip tint for a natural look.',translation:'我用染唇液打造自然妆感。',category:'彩妆词汇',lesson:2},
  {term:'setting spray',pron:'彩妆 · 名词',meaning:'定妆喷雾',example:'I finish my makeup with setting spray.',translation:'我最后用定妆喷雾完成妆容。',category:'彩妆词汇',lesson:2},
// 第三课：叙事框架
  {term:'hook',pron:'叙事名词',meaning:'钩子；吸引听众的开头',example:'Every good story starts with a strong hook.',translation:'每个好故事都从一个有力的钩子开始。',category:'叙事框架',lesson:3},
  {term:'Let me tell you about the time when…',pron:'钩子句型',meaning:'让我告诉你……的那次经历（正式）',example:'Let me tell you about the time when our KOL video got rejected.',translation:'让我告诉你我们的 KOL 视频被驳回的那次经历。',category:'叙事框架',lesson:3},
  {term:'Did I ever tell you about…?',pron:'钩子句型',meaning:'我跟你讲过……吗？（朋友间，更亲近）',example:'Did I ever tell you about our first livestream campaign?',translation:'我跟你讲过我们第一次直播活动吗？',category:'叙事框架',lesson:3},
  {term:'setting',pron:'叙事名词',meaning:'背景；开头交代时间事件',example:'Give a one-sentence setting, then get to the point.',translation:'用一句话交代背景，然后进入正题。',category:'叙事框架',lesson:3},
  {term:'At that time, I was working on…',pron:'背景句型',meaning:'当时，我正在做……',example:'At that time, I was working on a new serum launch.',translation:'当时，我正在做一个新品精华的发布。',category:'叙事框架',lesson:3},
  {term:'turning point',pron:'叙事名词',meaning:'转折点；故事的拐弯处',example:'The turning point came two days before launch.',translation:'转折点出现在发布前两天。',category:'叙事框架',lesson:3},
  {term:'Everything was going fine until…',pron:'转折句型',meaning:'一切顺利，直到……',example:'Everything was going fine until the platform rejected our video.',translation:'一切顺利，直到平台驳回了我们的视频。',category:'叙事框架',lesson:3},
  {term:'that’s when…',pron:'转折句型',meaning:'就在那时……',example:'I checked the data, and that’s when I saw sales had dropped 40%.',translation:'我看了数据，就在那时发现销量跌了 40%。',category:'叙事框架',lesson:3},
  {term:'close-up',pron:'叙事名词',meaning:'特写；放大一个画面',example:'Add one close-up to make the story vivid.',translation:'加一个特写，让故事生动起来。',category:'叙事框架',lesson:3},
  {term:'What I remember most vividly is…',pron:'特写句型',meaning:'我记得最生动的是……',example:'What I remember most vividly is our team re-editing at 1 a.m.',translation:'我记得最生动的是我们团队凌晨一点还在改视频。',category:'叙事框架',lesson:3},
  {term:'I can still picture / hear…',pron:'特写句型',meaning:'我现在还能想象／听到……',example:'I can still hear my manager’s calm voice on the phone.',translation:'我现在还能听到我经理在电话里冷静的声音。',category:'叙事框架',lesson:3},
  {term:'reflection',pron:'叙事名词',meaning:'感受与反思；故事的收尾',example:'End with a reflection, not just “and then it was over.”',translation:'用一个反思收尾，而不是停在"然后事情就结束了"。',category:'叙事框架',lesson:3},
  {term:'Looking back, I realized…',pron:'收尾句型',meaning:'回头看，我意识到……',example:'Looking back, I realized we should have checked every claim.',translation:'回头看，我意识到我们本该检查每一条宣称。',category:'叙事框架',lesson:3},
  {term:'It taught me… / That’s when I learned…',pron:'收尾句型',meaning:'它教会我……／就在那时我学会了……',example:'That’s when I learned to prepare a plan B.',translation:'就在那时我学会了要准备一个备选方案。',category:'叙事框架',lesson:3},

  // 第三课：故事与场景
  {term:'campaign',pron:'营销名词',meaning:'营销活动；推广项目',example:'Let me tell you about a campaign that almost went wrong.',translation:'让我讲一个差点出问题的活动。',category:'故事与场景',lesson:3},
  {term:'make the deadline',pron:'动词短语',meaning:'赶上截止日期',example:'Although it was stressful, we made the deadline.',translation:'虽然压力很大，我们还是赶上了截止日期。',category:'故事与场景',lesson:3},
  {term:'a last-minute change',pron:'名词短语',meaning:'临时变更',example:'Everything was ready until the manager demanded a last-minute change.',translation:'都准备好了，直到经理要求临时变更。',category:'故事与场景',lesson:3},
  {term:'re-edit the video',pron:'动词短语',meaning:'重新编辑视频',example:'We re-edited the video three times before launch.',translation:'发布前我们把视频重新剪了三遍。',category:'故事与场景',lesson:3},
  {term:'plan B',pron:'名词',meaning:'备选方案',example:'This experience taught me to always prepare a plan B.',translation:'这次经历教会我要永远准备备选方案。',category:'故事与场景',lesson:3},
  {term:'confirm the details',pron:'动词短语',meaning:'确认细节',example:'Confirm the details before working with KOLs.',translation:'和 KOL 合作之前先确认细节。',category:'故事与场景',lesson:3},
  {term:'a claim we missed',pron:'名词短语',meaning:'一条我们漏掉的宣称',example:'The platform rejected the video for a claim we missed.',translation:'平台因为我们漏掉的一条宣称驳回了视频。',category:'故事与场景',lesson:3},
  {term:'reach the audience',pron:'动词短语',meaning:'触达受众',example:'The video helped us reach a younger audience.',translation:'这条视频帮我们触达了更年轻的受众。',category:'故事与场景',lesson:3},
  {term:'grow from the experience',pron:'动词短语',meaning:'从经历中成长',example:'Although it was a hard week, I grew a lot from the experience.',translation:'虽然那是艰难的一周，但我从这次经历中成长了很多。',category:'故事与场景',lesson:3},
  {term:'a chronological list',pron:'名词短语',meaning:'按时间罗列的清单（流水账）',example:'A chronological list is not a story.',translation:'按时间罗列不是讲故事。',category:'故事与场景',lesson:3},
  {term:'speak in chunks',pron:'口语技巧',meaning:'分块说；三四个词停顿一下',example:'Speak in chunks — pause every three or four words.',translation:'分块说，每三四个词停顿一下。',category:'故事与场景',lesson:3},
  {term:'convey an emotion',pron:'动词短语',meaning:'传达一种情绪',example:'Before telling a story, decide what emotion you want to convey.',translation:'讲故事之前，先决定你想传达什么情绪。',category:'故事与场景',lesson:3},
// 第四课：人物描述
  {term:'appearance / personality / habit',pron:'人物三要素',meaning:'长相 / 性格 / 习惯爱好',example:'Describe her appearance, personality and habits — one or two details each.',translation:'从长相、性格、习惯三个角度各说一两个细节。',category:'人物描述',lesson:4},
  {term:'outgoing',pron:'形容词',meaning:'外向的',example:'She’s a very outgoing girl — she loves talking to everyone.',translation:'她是个很外向的女生，喜欢和所有人聊天。',category:'人物描述',lesson:4},
  {term:'accepting',pron:'形容词',meaning:'接纳的；包容的',example:'She is a really accepting person.',translation:'她是一个很包容的人。',category:'人物描述',lesson:4},
  {term:'forgiving',pron:'形容词',meaning:'宽恕人的（forgive → forgiving）',example:'My best friend is a really forgiving person.',translation:'我最好的朋友是个很宽容的人。',category:'人物描述',lesson:4},
  {term:'open-minded',pron:'形容词',meaning:'思想开明的；格局打开的',example:'Being open-minded helps you work with different people.',translation:'开明的心态帮助你与不同的人共事。',category:'人物描述',lesson:4},
  {term:'tolerant',pron:'形容词 · T-O-L-E-R-A-N-T',meaning:'容忍的；宽容的',example:'A good manager is tolerant of small mistakes.',translation:'好的管理者能容忍小错误。',category:'人物描述',lesson:4},
  {term:'graduation ceremony',pron:'名词短语',meaning:'毕业典礼',example:'At her graduation ceremony, her friend didn’t give a gift back.',translation:'在她的毕业典礼上，她朋友没有回礼。',category:'人物描述',lesson:4},
  {term:'quality',pron:'名词',meaning:'品质（讲人只讲一个）',example:'Pick one quality and prove it with one story.',translation:'选一个品质，用一个故事证明。',category:'人物描述',lesson:4},
  {term:'What I admire most about her is…',pron:'品质句型',meaning:'我最欣赏她的一点是……',example:'What I admire most about her is that she can forgive almost everything.',translation:'我最欣赏她的一点是，她几乎能原谅一切。',category:'人物描述',lesson:4},
  {term:'almost（≠ always）',pron:'副词',meaning:'几乎、大部分情况下（不要说得太绝对）',example:'She can forgive almost everything, even under hurt.',translation:'她几乎能原谅一切，即使受了伤。',category:'人物描述',lesson:4},
  {term:'definitely',pron:'副词',meaning:'肯定；一定',example:'She definitely loves traveling around the world.',translation:'她肯定喜欢环游世界。',category:'人物描述',lesson:4},

  // 第四课：观点与情绪
  {term:'What I’ve learned from her is…',pron:'收尾句型',meaning:'我从她身上学到的是……',example:'What I’ve learned from her is not to count every gift.',translation:'我从她身上学到的是，不要计较每一份礼物。',category:'观点与情绪',lesson:4},
  {term:'there was a time when…',pron:'时刻句型',meaning:'曾经有一次……（讲事例）',example:'There was a time when she forgave someone who hurt her.',translation:'曾经有一次，她原谅了伤害她的人。',category:'观点与情绪',lesson:4},
  {term:'less is more',pron:'表达原则',meaning:'少即是多；学会归纳，别铺太长',example:'Long story short — she stayed calm and saved the campaign.',translation:'长话短说——她很冷静，救回了这次活动。',category:'观点与情绪',lesson:4},
  {term:'unexpectedly / suddenly',pron:'转折副词',meaning:'出乎意料地／突然地（转折点点缀）',example:'Everything was fine until, unexpectedly, the platform rejected the video.',translation:'一切顺利，直到平台出乎意料地驳回了视频。',category:'观点与情绪',lesson:4},
  {term:'honestly / especially',pron:'点缀副词',meaning:'说实话／尤其（口语点缀，别每句都加）',example:'Honestly, I was terrified. Especially on the subway in Japan.',translation:'说实话，我吓坏了，尤其是在日本的地铁上。',category:'观点与情绪',lesson:4},
  {term:'awful',pron:'形容词',meaning:'很糟糕的（比 poor 语气强）',example:'It was awful — she prepared gifts for everyone and got nothing back.',translation:'太糟了——她给所有人准备了礼物，却什么都没收到。',category:'观点与情绪',lesson:4},
  {term:'This sucks.',pron:'俚语 · 慎用',meaning:'这太烂了（对熟人用，正式场合用 terrible）',example:'I told my best friend, "This sucks," and she just laughed.',translation:'我跟闺蜜说"这也太惨了"，她只是笑了。',category:'观点与情绪',lesson:4},
  {term:'empathy',pron:'名词',meaning:'同理心',example:'He showed real empathy when I made that mistake.',translation:'我犯错时他表现出了真正的同理心。',category:'观点与情绪',lesson:4},
  {term:'even under hurt',pron:'介词短语',meaning:'即使受了伤也……',example:'She can forgive almost everything, even under hurt.',translation:'即使受了伤，她几乎也能原谅一切。',category:'观点与情绪',lesson:4},
  {term:'To keep it short…',pron:'归纳句型',meaning:'长话短说……（讲太长时的自救）',example:'To keep it short: she forgave her, and I learned to let things go.',translation:'长话短说：她原谅了对方，我学会了放下。',category:'观点与情绪',lesson:4}
];

const readStore = (key, fallback) => {
  try {
    const value = localStorage.getItem(`maggie-studio-${key}`);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
};

const writeStore = (key, value) => {
  try {
    localStorage.setItem(`maggie-studio-${key}`, JSON.stringify(value));
  } catch {}
};

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
  '&':'&amp;',
  '<':'&lt;',
  '>':'&gt;',
  '"':'&quot;',
  "'":'&#39;'
}[ch]));

let mastered = new Set(readStore('mastered', []));
let activeFilter = '全部';
let lessonFilter = 'all';
let searchTerm = '';

function showPage(name) {
  const valid = ['home','notes','words','practice'].includes(name) ? name : 'home';

  document.querySelectorAll('.page').forEach((page) => {
    const visible = page.id === `page-${valid}`;
    page.classList.toggle('is-visible', visible);
    page.hidden = !visible;
  });

  document.querySelectorAll('.nav-link').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.page === valid);
  });

  document.getElementById('mainNav').classList.remove('open');
  document.getElementById('menuToggle').setAttribute('aria-expanded', 'false');
  window.scrollTo({top:0,behavior:'smooth'});

  if (valid === 'words') renderWords();
}

const notesCopy = {
  1: {
    kicker:'LESSON 01 · DEC 15 · COURSE 01 / 08',
    intro:'先把意思讲清，再挑重要的细节展开。这套方法可以用在 IELTS、面试和工作沟通里。',
    replay:'第一课视频回放',
    badge:'NOTICE<br>THE DETAILS'
  },
  2: {
    kicker:'LESSON 02 · DEC 17 · COURSE 02 / 08',
    intro:'从 I like 往前走一步：说明你的选择、判断标准、具体依据和取舍，让偏好听起来更专业。',
    replay:'第二课视频回放',
    badge:'REASONS<br>THAT LAND'
  },
  3: {
    kicker:'LESSON 03 · DEC 22 · COURSE 03 / 08',
    intro:'同一个经历，流水账是按时间报流程，故事是有转折、有特写、有感受。五格骨架：Hook → Setting → Turning point → Close-up → Reflection。',
    replay:'第三课视频回放',
    badge:'STORIES<br>THAT STICK'
  },
  4: {
    kicker:'LESSON 04 · DEC 24 · COURSE 04 / 08',
    intro:'讲人 = 一个品质 + 一个真实时刻 + 一面另一面 + 学到什么。Less is more：删掉罗列，留下故事。',
    replay:'第四课视频回放',
    badge:'PEOPLE<br>WITH STORIES'
  }
};

function showNotesLesson(number, scroll = false) {
  const lesson = [1,2,3,4].includes(Number(number)) ? Number(number) : 4;

  document.querySelectorAll('[data-note-panel]').forEach((panel) => {
    panel.hidden = Number(panel.dataset.notePanel) !== lesson;
  });

  document.querySelectorAll('[data-note-lesson]').forEach((button) => {
    const active = Number(button.dataset.noteLesson) === lesson;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  document.getElementById('notesKicker').textContent = notesCopy[lesson].kicker;
  document.getElementById('notesIntro').textContent = notesCopy[lesson].intro;
  document.getElementById('notesReplayText').textContent = notesCopy[lesson].replay;
  document.getElementById('notesBadge').innerHTML = notesCopy[lesson].badge;

  if (scroll) window.scrollTo({top:0,behavior:'smooth'});
}

function showPracticeLesson(number, scroll = false) {
  const lesson = [1,2,3,4].includes(Number(number)) ? Number(number) : 4;

  document.querySelectorAll('[data-practice-panel]').forEach((panel) => {
    panel.hidden = Number(panel.dataset.practicePanel) !== lesson;
  });

  document.querySelectorAll('[data-practice-lesson]').forEach((button) => {
    const active = Number(button.dataset.practiceLesson) === lesson;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  if (scroll) window.scrollTo({top:0,behavior:'smooth'});
}

showNotesLesson(4);
showPracticeLesson(4);

document.querySelectorAll('.nav-link[data-page]').forEach((button) => {
  button.addEventListener('click', () => showPage(button.dataset.page));
});

document.querySelectorAll('[data-go]').forEach((button) => {
  button.addEventListener('click', () => {
    if (button.dataset.noteOpen) showNotesLesson(button.dataset.noteOpen);
    showPage(button.dataset.go);
  });
});

document.querySelectorAll('[data-note-lesson]').forEach((button) => {
  button.addEventListener('click', () => showNotesLesson(button.dataset.noteLesson, true));
});

document.querySelectorAll('[data-practice-lesson]').forEach((button) => {
  button.addEventListener('click', () => showPracticeLesson(button.dataset.practiceLesson, true));
});

document.querySelectorAll('.brand').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    showPage('home');
  });
});

const nav = document.getElementById('mainNav');

document.getElementById('menuToggle').addEventListener('click', (event) => {
  const open = nav.classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(open));
});

const wordDeck = document.getElementById('wordDeck');

function renderWords() {
  const filtered = words.filter((item) => {
    const matchesFilter = activeFilter === '全部' || item.category === activeFilter;
    const matchesLesson = lessonFilter === 'all' || (item.lesson || 1) === Number(lessonFilter);
    const query = searchTerm.trim().toLowerCase();
    const matchesSearch = !query || [
      item.term,
      item.pron,
      item.meaning,
      item.example,
      item.translation,
      item.category
    ].join(' ').toLowerCase().includes(query);

    return matchesFilter && matchesLesson && matchesSearch;
  });

  document.getElementById('masteredCount').textContent = mastered.size;
  document.getElementById('totalCount').textContent = words.length;
  document.getElementById('visibleCount').textContent = `${filtered.length} 张卡片`;
  document.getElementById('emptyWords').hidden = filtered.length > 0;

  wordDeck.innerHTML = filtered.map((item) => {
    const index = words.indexOf(item);
    const done = mastered.has(index);

    return `
      <article class="word-card ${done ? 'mastered' : ''}" data-card="${index}" tabindex="0" aria-label="翻开 ${escapeHTML(item.term)}">
        <div class="word-front">
          <div class="word-category">
            <span>LESSON ${item.lesson || 1} · ${escapeHTML(item.category)}</span>
            <span>点开卡片 ↗</span>
          </div>
          <div class="word-topline">
            <span class="word-term">${escapeHTML(item.term)}</span>
            <button class="speak-word" data-speak="${escapeHTML(item.term)}" aria-label="听 ${escapeHTML(item.term)} 的发音">◖))</button>
          </div>
          <div class="word-pron">${escapeHTML(item.pron)}</div>
          <div class="word-meaning">想一想：这个表达怎么用？</div>
          <div class="word-bottom">
            <small>CLICK TO REVEAL</small>
            <button class="know-button" data-mark="${index}"><b>${done?'✓':'○'}</b>${done?'已掌握':'标记掌握'}</button>
          </div>
        </div>
        <div class="word-back" hidden>
          <div class="word-category">
            <span>LESSON ${item.lesson || 1} · ${escapeHTML(item.category)}</span>
            <span>释义与例句</span>
          </div>
          <div class="word-meaning"><b>${escapeHTML(item.meaning)}</b></div>
          <div class="word-example"><b>${escapeHTML(item.example)}</b><br>${escapeHTML(item.translation)}</div>
          <div class="word-bottom">
            <small>放进你自己的句子里</small>
            <button class="know-button" data-mark="${index}"><b>${done?'✓':'○'}</b>${done?'已掌握':'标记掌握'}</button>
          </div>
        </div>
      </article>`;
  }).join('');
}

renderWords();

document.getElementById('wordSearch').addEventListener('input', (event) => {
  searchTerm = event.target.value;
  renderWords();
});

document.getElementById('wordFilters').addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;

  activeFilter = button.dataset.filter;
  document.querySelectorAll('#wordFilters .filter-chip').forEach((chip) => {
    chip.classList.toggle('selected', chip === button);
  });
  renderWords();
});

document.getElementById('lessonFilters').addEventListener('click', (event) => {
  const button = event.target.closest('[data-lesson-filter]');
  if (!button) return;

  lessonFilter = button.dataset.lessonFilter;
  document.querySelectorAll('#lessonFilters .filter-chip').forEach((chip) => {
    chip.classList.toggle('selected', chip === button);
  });
  renderWords();
});

wordDeck.addEventListener('click', (event) => {
  const mark = event.target.closest('[data-mark]');

  if (mark) {
    const index = Number(mark.dataset.mark);
    mastered.has(index) ? mastered.delete(index) : mastered.add(index);
    writeStore('mastered', [...mastered]);
    renderWords();
    return;
  }

  const speak = event.target.closest('[data-speak]');

  if (speak) {
    event.stopPropagation();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(speak.dataset.speak);
      utterance.lang = 'en-US';
      utterance.rate = .88;
      window.speechSynthesis.speak(utterance);
    }
    return;
  }

  const card = event.target.closest('[data-card]');
  if (card) flipCard(card);
});

wordDeck.addEventListener('keydown', (event) => {
  if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-card]')) {
    event.preventDefault();
    flipCard(event.target);
  }
});

function flipCard(card) {
  const front = card.querySelector('.word-front');
  const back = card.querySelector('.word-back');
  const flipped = !back.hidden;

  front.hidden = !flipped;
  back.hidden = flipped;
  card.classList.toggle('flipped', !flipped);
}

document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    showPage('words');
    document.getElementById('wordSearch').focus();
  }

  if (event.key === 'Escape') {
    nav.classList.remove('open');
    document.getElementById('menuToggle').setAttribute('aria-expanded', 'false');
  }
});

const homework = readStore('homework', []);

document.querySelectorAll('[data-homework]').forEach((check) => {
  check.checked = homework.includes(Number(check.dataset.homework));

  check.addEventListener('change', () => {
    const updated = [...document.querySelectorAll('[data-homework]:checked')]
      .map((input) => Number(input.dataset.homework));
    writeStore('homework', updated);
  });
});

function setupChoiceQuiz({question,feedback,reset,options,success,error}) {
  const container = document.getElementById(question);
  const feedbackNode = document.getElementById(feedback);

  function resetQuiz() {
    feedbackNode.textContent = '';
    feedbackNode.className = 'feedback';
    container.innerHTML = options.map((option,i) =>
      `<button class="choice-option" data-choice="${i}">${escapeHTML(option.text)}</button>`
    ).join('');
  }

  container.addEventListener('click', (event) => {
    const optionButton = event.target.closest('[data-choice]');
    if (!optionButton) return;

    const answer = options[Number(optionButton.dataset.choice)];

    container.querySelectorAll('.choice-option').forEach((button) => {
      button.disabled = true;
      if (options[Number(button.dataset.choice)].correct) {
        button.classList.add('correct');
      }
    });

    if (answer.correct) {
      feedbackNode.textContent = success;
      feedbackNode.classList.add('good');
    } else {
      optionButton.classList.add('wrong');
      feedbackNode.textContent = error;
      feedbackNode.classList.add('bad');
    }
  });

  document.getElementById(reset).addEventListener('click', resetQuiz);
  resetQuiz();
}

setupChoiceQuiz({
  question:'choiceQuestion',
  feedback:'choiceFeedback',
  reset:'resetChoice',
  options:[
    {text:'I work with KOLs to promote new products.',correct:true},
    {text:'I work KOLs for promotion new products.',correct:false},
    {text:'I collaborate to KOLs and check promotion.',correct:false}
  ],
  success:'答对了！work with / collaborate with + 人；promote + 产品。',
  error:'再留意动词搭配：work with KOLs，promote new products。'
});

setupChoiceQuiz({
  question:'l2choiceQuestion',
  feedback:'l2choiceFeedback',
  reset:'l2resetChoice',
  options:[
    {text:'What appears to me is its clear ingredient information.',correct:false},
    {text:'What appeals to me is its clear ingredient information.',correct:true},
    {text:'What appeal to me its clear ingredient information.',correct:false}
  ],
  success:'答对了！What appeals to me is… = 最吸引我的是……。',
  error:'再留意 appeal 的形式，以及后面接 is：What appeals to me is…。'
});


setupChoiceQuiz({
  question:'l3choiceQuestion',
  feedback:'l3choiceFeedback',
  reset:'l3resetChoice',
  options:[
    {text:'Last week I did a livestream. First we prepared, then we started…',correct:false},
    {text:'Did I ever tell you about our first livestream? The first ten minutes were great — until they weren’t.',correct:true},
    {text:'I am a marketing person. I work in beauty. Last week I had a livestream…',correct:false}
  ],
  success:'答对了！钩子要让人停下来听：先抛结果或悬念。',
  error:'再想想：A 是流水账开头（First… then…），C 从自我介绍讲起，听者已经走神了。'
});

setupGapQuiz({
  button:'l3checkGaps',
  selects:['l3gap1','l3gap2','l3gap3','l3gap4'],
  answers:['Let me tell you about the time when','until','What I remember most vividly is','a backup plan is always worth preparing'],
  feedback:'l3gapFeedback',
  success:'完整正确：钩子 → until 转折 → 特写 → 感受，这个故事站住了。'
});


setupChoiceQuiz({
  question:'l4choiceQuestion',
  feedback:'l4choiceFeedback',
  reset:'l4resetChoice',
  options:[
    {text:'She always forgive anyone, even under hurt.',correct:false},
    {text:'What I admire most about her is that she can forgive almost everything, even under hurt.',correct:true},
    {text:'She is a forgiving and nice and good person.',correct:false}
  ],
  success:'答对了！品质句 = What I admire most about her is… + almost（不说得太绝对）。',
  error:'再检查：A 缺主句句型且 always 太绝对；C 是形容词罗列。'
});

setupGapQuiz({
  button:'l4checkGaps',
  selects:['l4gap1','l4gap2','l4gap3'],
  answers:['What I admire most about her is','For example, there was a time when','What I’ve learned from her is'],
  feedback:'l4gapFeedback',
  success:'完整正确：品质 → 时刻 → 学到，这个人物立住了。'
});

let roadmapMessageTimer;

document.querySelectorAll('[data-coming]').forEach((button) => {
  button.addEventListener('click', () => {
    const message = document.getElementById('roadmapMessage');
    const lessonNumber = button.dataset.coming;

    message.textContent = `第 ${lessonNumber} 课还没上；课堂笔记、词汇和练习会在课后补进这份课程手册。`;
    message.classList.add('message-active');

    clearTimeout(roadmapMessageTimer);
    roadmapMessageTimer = setTimeout(() => {
      message.textContent = '课程路线依据目前的教学规划；未上课程保留为更新位置。';
      message.classList.remove('message-active');
    }, 4200);
  });
});

function setupGapQuiz({button,selects,answers,feedback,success}) {
  document.getElementById(button).addEventListener('click', () => {
    const nodes = selects.map((id) => document.getElementById(id));
    let right = 0;

    nodes.forEach((select,index) => {
      const correct = select.value === answers[index];
      select.classList.toggle('correct', correct);
      select.classList.toggle('wrong', !correct);
      if (correct) right++;
    });

    const feedbackNode = document.getElementById(feedback);
    feedbackNode.className = `feedback ${right === answers.length ? 'good' : 'bad'}`;
    feedbackNode.textContent = right === answers.length
      ? success
      : `答对 ${right}/${answers.length}。正确顺序：${answers.join(' / ')}。`;
  });
}

setupGapQuiz({
  button:'checkGaps',
  selects:['gap1','gap2','gap3'],
  answers:['digital marketing','collaborate with','promote'],
  feedback:'gapFeedback',
  success:'完整正确：digital marketing · collaborate with · promote。'
});

setupGapQuiz({
  button:'l2checkGaps',
  selects:['l2gap1','l2gap2','l2gap3'],
  answers:['I’d go with','What matters most to me is','Although'],
  feedback:'l2gapFeedback',
  success:'完整正确：选择 → 标准 → 取舍，这条推荐逻辑已经连起来了。'
});

document.querySelectorAll('[data-timer]').forEach((root) => {
  const prepareSeconds = Number(root.dataset.prepare);
  const speakingSeconds = Number(root.dataset.speaking);
  const display = root.querySelector('[data-timer-display]');
  const start = root.querySelector('[data-timer-start]');
  const reset = root.querySelector('[data-timer-reset]');
  const status = root.querySelector('[data-timer-status]');
  const modes = [...root.querySelectorAll('.timer-mode')];

  let selectedMode = prepareSeconds;
  let timerRemaining = selectedMode;
  let timerInterval = null;

  function updateDisplay() {
    const mins = Math.floor(timerRemaining / 60).toString().padStart(2,'0');
    const secs = (timerRemaining % 60).toString().padStart(2,'0');
    display.textContent = `${mins}:${secs}`;
  }

  function stopTimer(message) {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = null;
    start.innerHTML = '开始计时 <span>▶</span>';
    if (message) status.textContent = message;
  }

  modes.forEach((button) => {
    button.addEventListener('click', () => {
      stopTimer();
      modes.forEach((mode) => mode.classList.toggle('active', mode === button));
      selectedMode = Number(button.dataset.seconds);
      timerRemaining = selectedMode;
      updateDisplay();

      status.textContent = selectedMode === prepareSeconds
        ? `准备 ${prepareSeconds} 秒，只记关键词，不写完整答案。`
        : `回答 ${speakingSeconds} 秒：选择 → 标准 → 依据 → 取舍。`;
    });
  });

  start.addEventListener('click', () => {
    if (timerInterval) {
      stopTimer('计时暂停了。准备好后可以继续。');
      return;
    }

    if (timerRemaining <= 0) timerRemaining = selectedMode;

    start.innerHTML = '暂停计时 <span>Ⅱ</span>';
    status.textContent = selectedMode === prepareSeconds
      ? '准备中：只写关键词，别急着写句子。'
      : '计时进行中：慢慢说，把理由讲完整。';

    timerInterval = setInterval(() => {
      timerRemaining--;
      updateDisplay();

      if (timerRemaining <= 0) {
        stopTimer(
          selectedMode === prepareSeconds
            ? '准备时间结束。切换到回答模式，开始说。'
            : '练习结束。检查一下：选择、标准、依据和取舍都说到了吗？'
        );
      }
    },1000);
  });

  reset.addEventListener('click', () => {
    stopTimer('计时已重置。');
    timerRemaining = selectedMode;
    updateDisplay();
  });

  updateDisplay();
});

document.querySelectorAll('[data-draft]').forEach((textarea) => {
  const key = textarea.dataset.storeKey;
  const saved = document.getElementById(textarea.dataset.saveLabel);

  textarea.value = readStore(key, '');

  textarea.addEventListener('input', () => {
    writeStore(key, textarea.value);
    saved.textContent = '已保存在此浏览器';
  });
});

document.querySelectorAll('[data-page]').forEach((button) => {
  button.setAttribute('aria-label', button.textContent.trim());
});
