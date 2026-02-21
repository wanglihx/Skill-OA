/* KOA 智能诊疗管理系统 · Demo — app.js */

var SKILL_COLORS = {
  11:{bg:'#6A1B9A',name:'总领调度'},1:{bg:'#1976D2',name:'知识问答'},
  2:{bg:'#00897B',name:'病史采集'},3:{bg:'#1976D2',name:'个性化问答'},
  4:{bg:'#E65100',name:'影像分析'},5:{bg:'#E65100',name:'影像预处理'},
  6:{bg:'#546E7A',name:'记忆写入'},7:{bg:'#AD1457',name:'步态分析'},
  8:{bg:'#2E7D32',name:'个性化管理'},9:{bg:'#F9A825',name:'康复指导'},
  10:{bg:'#D32F2F',name:'安全监测'}
};
var SCENARIO_NAMES = ['首诊流程','知识问答','影像分析','步态分析','康复指导'];
var BASE_PROFILE = {name:'张女士',age:'58岁',gender:'女',bmi:'26.2',chief:'双膝关节疼痛3月，左侧为主',history:'高血压病史5年',diagnosis:'疑似膝骨关节炎',treatment:'建议X线检查；外用药物+物理治疗优先'};
var BASE_PROFILE_DOC = {name:'张某',age:'58岁',gender:'女',bmi:'26.2',chief:'双膝OA疑诊，左侧为主，晨僵<30min',history:'HTN 5年，规律服药',diagnosis:'双膝OA（待影像确认）',treatment:'完善X线；外用NSAIDs+物理治疗'};
var SCENARIO_ROUTES = {0:[11,2,8,6],1:[11,1,3,1],2:[11,5,4,6,8],3:[11,7,6,8],4:[11,9,8]};

function R(ids,states){return ids.map(function(id,i){return {id:id,status:states[i]}});}

// ── 场景0：首诊流程 ──
var S0_patient = [
  {role:'system',skill:11,skillName:'总领调度',content:'您好，请问您是患者本人还是医生？',profileUpdate:{name:'张女士'},routingState:R([11,2,8,6],['active','pending','pending','pending'])},
  {role:'user',skill:null,skillName:null,content:'我是患者',profileUpdate:null,routingState:R([11,2,8,6],['active','pending','pending','pending'])},
  {role:'system',skill:11,skillName:'总领调度',content:'好的，我将以通俗易懂的方式为您服务。请问您今天想咨询什么问题？',profileUpdate:null,routingState:R([11,2,8,6],['completed','pending','pending','pending'])},
  {role:'user',skill:null,skillName:null,content:'我膝盖疼了大概三个月了，上下楼梯特别明显',profileUpdate:null,routingState:R([11,2,8,6],['completed','active','pending','pending'])},
  {role:'system',skill:2,skillName:'病史采集',content:'了解，我来帮您做一个详细的病史采集。请问您今年多大年纪？有没有测过体重和身高？',profileUpdate:null,routingState:R([11,2,8,6],['completed','active','pending','pending'])},
  {role:'user',skill:null,skillName:null,content:'我58岁，身高160cm，体重67公斤',profileUpdate:{age:'58岁',gender:'女',bmi:'26.2'},routingState:R([11,2,8,6],['completed','active','pending','pending'])},
  {role:'system',skill:2,skillName:'病史采集',content:'好的。请问疼痛主要在哪一侧？早晨起来会不会觉得膝盖僵硬？有没有其他疾病，比如高血压、糖尿病？',profileUpdate:null,routingState:R([11,2,8,6],['completed','active','pending','pending'])},
  {role:'user',skill:null,skillName:null,content:'两边都疼，左边更严重一些。早上确实会僵硬，大概十几分钟就好了。我有高血压，吃了五年的药了',profileUpdate:{chief:'双膝关节疼痛3月，左侧为主',history:'高血压病史5年'},routingState:R([11,2,8,6],['completed','completed','active','pending'])},
  {role:'system',skill:8,skillName:'个性化管理',content:'根据您提供的信息，初步评估如下：您的症状符合膝骨关节炎的典型表现——双膝疼痛以左侧为主，伴晨僵（<30分钟），上下楼梯加重。BMI 26.2 属于超重范围，建议适当控制体重以减轻关节负荷。考虑到您有高血压病史，用药方面需避免长期使用非甾体抗炎药（NSAIDs），建议优先考虑外用药物和物理治疗。建议您进一步完善膝关节X线检查以明确病变程度。',profileUpdate:{diagnosis:'疑似膝骨关节炎',treatment:'建议X线检查；外用药物+物理治疗优先'},routingState:R([11,2,8,6],['completed','completed','completed','active'])},
  {role:'system-notice',skill:6,skillName:'记忆写入',content:'[系统提示] 患者档案已建立，病史信息和初步评估已写入记忆系统',profileUpdate:null,routingState:R([11,2,8,6],['completed','completed','completed','completed'])}
];

var S0_doctor = [
  {role:'system',skill:11,skillName:'总领调度',content:'您好，请问您是患者本人还是医生？',profileUpdate:{name:'张某'},routingState:R([11,2,8,6],['active','pending','pending','pending'])},
  {role:'user',skill:null,skillName:null,content:'我是接诊医生',profileUpdate:null,routingState:R([11,2,8,6],['active','pending','pending','pending'])},
  {role:'system',skill:11,skillName:'总领调度',content:'已切换至专业模式。请提供患者基本信息以启动病史采集流程。',profileUpdate:null,routingState:R([11,2,8,6],['completed','pending','pending','pending'])},
  {role:'user',skill:null,skillName:null,content:'女，58岁，BMI 26.2，主诉双膝关节疼痛3月，左侧为著，上下楼梯加重',profileUpdate:{age:'58岁',gender:'女',bmi:'26.2',chief:'双膝OA疑诊，左侧为主，晨僵<30min'},routingState:R([11,2,8,6],['completed','active','pending','pending'])},
  {role:'system',skill:2,skillName:'病史采集',content:'已记录主诉。请补充以下信息：\n1. 晨僵持续时间\n2. 既往史（外伤、手术、慢性病）\n3. 用药史\n4. 功能评估（WOMAC/VAS评分，如有）',profileUpdate:null,routingState:R([11,2,8,6],['completed','active','pending','pending'])},
  {role:'user',skill:null,skillName:null,content:'晨僵约15min。既往HTN 5年，规律服用氨氯地平5mg qd，无外伤及手术史。VAS静息2分，活动5分。WOMAC未评',profileUpdate:{history:'HTN 5年，规律服药'},routingState:R([11,2,8,6],['completed','completed','active','pending'])},
  {role:'system',skill:8,skillName:'个性化管理',content:'病史采集完成，综合评估如下：\n\n临床特征：双膝关节痛，左侧为主，晨僵<30min，负重加重，符合OA临床诊断标准（ACR标准）。BMI 26.2（超重），合并HTN。\n\n初步建议：\n1. 完善双膝正位X线（负重位），明确KL分级\n2. 保守治疗优先：外用双氯芬酸凝胶+物理治疗\n3. 合并HTN，口服NSAIDs需谨慎，必要时选择COX-2选择性抑制剂并监测血压\n4. 建议完善WOMAC评分作为基线功能评估\n5. 体重管理：目标BMI<24',profileUpdate:{diagnosis:'双膝OA（待影像确认）',treatment:'完善X线；外用NSAIDs+物理治疗'},routingState:R([11,2,8,6],['completed','completed','completed','active'])},
  {role:'system-notice',skill:6,skillName:'记忆写入',content:'[系统提示] 患者档案已建立，结构化病历与初步评估已写入记忆系统',profileUpdate:null,routingState:R([11,2,8,6],['completed','completed','completed','completed'])}
];

// ── 场景1：知识问答 ──
var S1_patient = [
  {role:'user',skill:null,skillName:null,content:'骨关节炎和类风湿关节炎有什么区别？',profileUpdate:null,routingState:R([11,1,3,1],['completed','active','pending','pending'])},
  {role:'system',skill:1,skillName:'知识问答',content:'骨关节炎（OA）和类风湿关节炎（RA）是两种不同的关节疾病：\n\n1. 病因不同：OA 是关节软骨退行性病变，属于"磨损型"；RA 是自身免疫性疾病，免疫系统攻击关节滑膜。\n2. 好发人群：OA 多见于中老年人，尤其是负重关节；RA 可发生于任何年龄，女性多见。\n3. 关节表现：OA 以疼痛和僵硬为主，晨僵通常<30分钟；RA 晨僵常>1小时，伴关节肿胀、对称性受累。\n4. 实验室检查：OA 炎症指标通常正常；RA 常有RF、抗CCP抗体阳性，ESR/CRP升高。\n\n参考文献：《骨关节炎诊疗指南（2018年版）》；EULAR RA Guidelines 2020',profileUpdate:null,routingState:R([11,1,3,1],['completed','completed','pending','pending'])},
  {role:'user',skill:null,skillName:null,content:'根据我的情况，需要做关节置换手术吗？',profileUpdate:null,routingState:R([11,1,3,1],['completed','completed','active','pending'])},
  {role:'system',skill:3,skillName:'个性化问答',content:'根据您的档案记录，目前您被初步评估为疑似膝骨关节炎，但尚未完成影像学检查（如膝关节X线），因此还无法确定KL分级。关节置换手术通常适用于KL IV级（严重骨关节炎）且保守治疗无效的患者。建议您先完善膝关节X线检查，明确病变程度后再评估是否需要手术。目前阶段，保守治疗（物理治疗、体重管理、外用药物）是首选方案。',profileUpdate:null,routingState:R([11,1,3,1],['completed','completed','completed','active'])},
  {role:'user',skill:null,skillName:null,content:'氨基葡萄糖对骨关节炎有用吗？',profileUpdate:null,routingState:R([11,1,3,1],['completed','completed','completed','active'])},
  {role:'system',skill:1,skillName:'知识问答',content:'氨基葡萄糖（Glucosamine）在骨关节炎治疗中的证据存在争议：\n\n1. 部分研究显示硫酸氨基葡萄糖（每日1500mg）可能对轻中度膝OA有一定症状缓解作用。\n2. 但多项大型RCT（如GAIT研究）未能证实其优于安慰剂。\n3. 国际指南态度不一：OARSI 2019指南列为"不确定推荐"；AAOS指南不推荐。\n4. 安全性较好，副作用少，但不建议作为主要治疗手段。\n\n建议将其作为辅助手段，核心治疗仍应以运动疗法、体重管理和规范药物治疗为主。\n\n参考文献：GAIT Study, NEJM 2006; OARSI Guidelines 2019',profileUpdate:null,routingState:R([11,1,3,1],['completed','completed','completed','completed'])}
];

var S1_doctor = [
  {role:'user',skill:null,skillName:null,content:'OA与RA的鉴别诊断要点？',profileUpdate:null,routingState:R([11,1,3,1],['completed','active','pending','pending'])},
  {role:'system',skill:1,skillName:'知识问答',content:'OA与RA鉴别要点：\n\n1. 发病机制：OA为软骨退变+骨重塑；RA为滑膜炎症驱动的自身免疫病\n2. 晨僵：OA<30min（胶着现象）；RA>60min\n3. 受累关节：OA好发DIP、第一CMC、膝、髋；RA好发MCP、PIP、腕，对称性\n4. 影像学：OA见关节间隙狭窄、骨赘、软骨下硬化/囊变；RA见关节周围骨质疏松、骨侵蚀\n5. 实验室：OA的RF/抗CCP/ESR/CRP通常正常；RA多有RF+、抗CCP+、ESR↑、CRP↑\n6. 滑液分析：OA为非炎性（WBC<2000/μL）；RA为炎性（WBC 5000-50000/μL）\n\nRef: ACR/EULAR 2010 RA Classification Criteria; Altman 1986 OA Criteria',profileUpdate:null,routingState:R([11,1,3,1],['completed','completed','pending','pending'])},
  {role:'user',skill:null,skillName:null,content:'该患者目前是否有TKA指征？',profileUpdate:null,routingState:R([11,1,3,1],['completed','completed','active','pending'])},
  {role:'system',skill:3,skillName:'个性化问答',content:'根据患者档案：58岁女性，双膝OA疑诊，尚未完成影像学评估，KL分级未知。\n\nTKA适应证评估：\n1. 影像学：需KL III-IV级，目前缺失——建议先完善负重位X线\n2. 症状：VAS活动痛5分，中度疼痛，尚未达到"保守治疗充分失败"标准\n3. 功能：WOMAC未评，建议完善基线评估\n4. 保守治疗：尚未系统实施\n\n结论：目前不具备TKA指征。建议完善影像+功能评估，先行3-6个月规范保守治疗，治疗无效后再评估手术时机。',profileUpdate:null,routingState:R([11,1,3,1],['completed','completed','completed','active'])},
  {role:'user',skill:null,skillName:null,content:'氨基葡萄糖的循证证据等级如何？',profileUpdate:null,routingState:R([11,1,3,1],['completed','completed','completed','active'])},
  {role:'system',skill:1,skillName:'知识问答',content:'氨基葡萄糖循证证据汇总：\n\n1. 硫酸氨基葡萄糖（GS）1500mg/d：Cochrane 2005 Meta分析示有小幅症状改善（ES=0.35），但异质性大，证据等级Moderate\n2. 盐酸氨基葡萄糖（GH）：GAIT研究（NEJM 2006, n=1583, RCT）示GH vs安慰剂无显著差异（p=0.14），证据等级High\n3. 结构修饰作用：GUIDE研究示GS可能延缓关节间隙狭窄，但后续研究未能复现\n4. 指南推荐：OARSI 2019"不确定"；AAOS 2013"不推荐"（强推荐）；ESCEO 2019"有条件推荐GS"\n\n总体证据等级：Low to Moderate，存在显著争议。\n\nRef: Towheed TE, Cochrane 2005; Clegg DO, NEJM 2006; Bruyère O, Semin Arthritis Rheum 2016',profileUpdate:null,routingState:R([11,1,3,1],['completed','completed','completed','completed'])}
];

// ── 场景2：影像分析 ──
var S2_patient = [
  {role:'user',skill:null,skillName:null,content:'我拍了膝关节X线片，帮我看看',profileUpdate:null,routingState:R([11,5,4,6,8],['completed','active','pending','pending','pending']),hasImage:true},
  {role:'system',skill:5,skillName:'影像预处理',content:'影像预处理完成。已通过GLIP模型检测到左膝及右膝关节区域，自动完成ROI裁剪。',profileUpdate:null,routingState:R([11,5,4,6,8],['completed','completed','active','pending','pending'])},
  {role:'system',skill:4,skillName:'影像分析',content:'X线影像分析结果如下：\n\n左膝：KL III级（中度骨关节炎）\n- 关节间隙中度狭窄\n- 可见明显骨赘形成\n- 轻度软骨下骨硬化\n\n右膝：KL II级（轻度骨关节炎）\n- 关节间隙轻度狭窄\n- 可见少量骨赘\n\n置信度：左膝 0.87，右膝 0.82',profileUpdate:{kl:'左膝 KL III级 / 右膝 KL II级'},routingState:R([11,5,4,6,8],['completed','completed','completed','active','pending'])},
  {role:'system-notice',skill:6,skillName:'记忆写入',content:'[系统提示] 影像分析结果已写入患者档案',profileUpdate:null,routingState:R([11,5,4,6,8],['completed','completed','completed','completed','active'])},
  {role:'system',skill:8,skillName:'个性化管理',content:'结合您的影像结果和病史综合分析：左膝KL III级提示中度骨关节炎，右膝KL II级为轻度。目前左膝病变较为明显，建议采取阶梯化治疗策略：首先加强保守治疗（物理治疗、适度运动、体重管理），配合外用NSAIDs；若保守治疗3-6个月效果不佳，可考虑关节腔注射治疗。暂不建议手术干预。',profileUpdate:{diagnosis:'膝骨关节炎（左KL III / 右KL II）',treatment:'阶梯化保守治疗；外用NSAIDs；必要时关节腔注射'},routingState:R([11,5,4,6,8],['completed','completed','completed','completed','completed'])}
];

var S2_doctor = [
  {role:'user',skill:null,skillName:null,content:'上传该患者双膝正位X线片，请分析',profileUpdate:null,routingState:R([11,5,4,6,8],['completed','active','pending','pending','pending']),hasImage:true},
  {role:'system',skill:5,skillName:'影像预处理',content:'GLIP预处理完成：\n- 左膝ROI：检测置信度0.96，关节间隙区域完整，股骨远端/胫骨近端边界清晰\n- 右膝ROI：检测置信度0.94，结构完整\n- 图像质量评分：左膝92/100，右膝89/100\n- 投照体位：AP正位，负重位',profileUpdate:null,routingState:R([11,5,4,6,8],['completed','completed','active','pending','pending'])},
  {role:'system',skill:4,skillName:'影像分析',content:'CLIP-OA分级结果：\n\n左膝：\n- KL分级：III级（概率分布：KL0 0.02, KL1 0.03, KL2 0.08, KL3 0.72, KL4 0.15）\n- 关节间隙：内侧间室中度狭窄（约3.2mm，正常参考>4.5mm）\n- 骨赘：胫骨平台内侧及股骨内髁明显骨赘形成\n- 软骨下骨：内侧胫骨平台轻度硬化\n- Grad-CAM关注区域：内侧间室关节间隙及胫骨平台内侧缘\n\n右膝：\n- KL分级：II级（概率分布：KL0 0.05, KL1 0.13, KL2 0.68, KL3 0.12, KL4 0.02）\n- 关节间隙：内侧间室轻度狭窄（约4.1mm）\n- 骨赘：胫骨平台内侧少量骨赘\n\n置信度：左膝0.87，右膝0.82。左膝KL3/KL4概率差0.57>0.15，分级可靠。',profileUpdate:{kl:'左膝 KL III级 / 右膝 KL II级'},routingState:R([11,5,4,6,8],['completed','completed','completed','active','pending'])},
  {role:'system-notice',skill:6,skillName:'记忆写入',content:'[系统提示] 影像分析结果及KL分级已写入患者结构化档案',profileUpdate:null,routingState:R([11,5,4,6,8],['completed','completed','completed','completed','active'])},
  {role:'system',skill:8,skillName:'个性化管理',content:'影像学确认双膝OA（左KL III / 右KL II），结合临床综合评估：\n\n1. 左膝（KL III）：内侧间室为主，建议阶梯化治疗——外用NSAIDs+物理治疗为一线；效果不佳可考虑关节腔注射（HA或PRP）；合并HTN，口服NSAIDs选COX-2抑制剂并监测血压\n2. 右膝（KL II）：以保守治疗为主，重点在体重管理和运动处方\n3. 功能评估：建议完善WOMAC评分作为治疗基线\n4. 随访计划：3个月后复评，6个月复查X线\n5. 暂无TKA指征',profileUpdate:{diagnosis:'双膝OA（左KL III / 右KL II）',treatment:'阶梯化治疗；外用NSAIDs→关节腔注射；3月复评'},routingState:R([11,5,4,6,8],['completed','completed','completed','completed','completed'])}
];

// ── 场景3：步态分析 ──
var S3_patient = [
  {role:'user',skill:null,skillName:null,content:'我录了一段走路的视频，帮我分析一下',profileUpdate:null,routingState:R([11,7,6,8],['completed','active','pending','pending']),hasVideo:true},
  {role:'system',skill:7,skillName:'步态分析',content:'步态视频分析完成，结果如下：\n\n基本参数：\n- 步频：98步/分钟（正常参考100-120）\n- 步幅：左侧0.52m，右侧0.58m（轻度不对称）\n- 步态对称性指数：0.89（正常>0.95）\n\n膝关节运动分析：\n- 左膝屈伸角度范围：8°-52°（正常0°-60°），伸展受限\n- 右膝屈伸角度范围：5°-58°，基本正常\n- 左膝支撑相缩短（占步态周期38%，正常40%），提示疼痛回避步态\n\n异常模式：左下肢轻度跛行，左膝支撑相缩短伴屈伸活动度下降，符合疼痛回避步态特征。',profileUpdate:null,routingState:R([11,7,6,8],['completed','completed','active','pending'])},
  {role:'system-notice',skill:6,skillName:'记忆写入',content:'[系统提示] 步态分析报告已写入患者档案',profileUpdate:null,routingState:R([11,7,6,8],['completed','completed','completed','active'])},
  {role:'system',skill:8,skillName:'个性化管理',content:'结合您的步态分析结果：您走路时左腿承重时间偏短，说明左膝在回避疼痛，左膝的弯曲幅度也比右膝小一些。这些都和您左膝骨关节炎较重（KL III级）的情况吻合。\n\n建议：\n1. 加强左侧股四头肌力量训练，改善膝关节稳定性\n2. 步行时可使用右手持拐杖辅助，减轻左膝负荷\n3. 选择有缓冲的运动鞋，避免硬底鞋\n4. 建议1个月后复查步态，评估康复训练效果',profileUpdate:{rehab:'步态异常：左膝疼痛回避步态，建议强化股四头肌训练'},routingState:R([11,7,6,8],['completed','completed','completed','completed'])}
];

var S3_doctor = [
  {role:'user',skill:null,skillName:null,content:'上传该患者步态视频，请进行定量分析',profileUpdate:null,routingState:R([11,7,6,8],['completed','active','pending','pending']),hasVideo:true},
  {role:'system',skill:7,skillName:'步态分析',content:'SAM4Dcap步态分析报告：\n\n时空参数：\n- 步频：98步/min | 步速：0.92m/s（正常参考1.1-1.4m/s）\n- 步幅：左0.52m / 右0.58m | 步幅对称性指数SI=0.89\n- 步宽：0.14m（正常范围）\n- 单腿支撑时间：左38% / 右42%（正常各40%）\n- 双支撑相：20%（正常参考10-12%，提示稳定性代偿）\n\n膝关节运动学：\n- 左膝ROM：8°-52°（伸展受限8°，屈曲受限8°）\n- 右膝ROM：5°-58°（基本正常）\n- 左膝摆动相峰值屈曲角速度：降低约25%\n- 内外翻：左膝内翻趋势增加约3°\n\n异常模式识别：\n- 左下肢抗痛步态（antalgic gait），置信度0.91\n- 左膝支撑相缩短+双支撑相延长，符合疼痛回避代偿模式\n- 左膝内翻增加与内侧间室OA病变一致',profileUpdate:null,routingState:R([11,7,6,8],['completed','completed','active','pending'])},
  {role:'system-notice',skill:6,skillName:'记忆写入',content:'[系统提示] 步态分析定量数据已写入患者结构化档案',profileUpdate:null,routingState:R([11,7,6,8],['completed','completed','completed','active'])},
  {role:'system',skill:8,skillName:'个性化管理',content:'步态分析与影像学关联评估：\n\n1. 左膝抗痛步态与KL III级内侧间室病变一致，内翻增加3°提示力线偏移\n2. 步速0.92m/s低于同龄正常值，双支撑相延长反映稳定性下降\n3. 左膝ROM受限（伸展-8°/屈曲-8°）需纳入康复目标\n\n建议：\n1. 康复重点：左侧股四头肌/臀中肌强化，改善动态稳定性\n2. 考虑外侧楔形鞋垫纠正内翻力线\n3. 步态再训练：重点改善左膝支撑相时长与伸展角度\n4. 1个月后复查步态，量化评估康复效果\n5. 步态数据可作为后续治疗决策（如HTO/TKA）的功能学参考',profileUpdate:{rehab:'抗痛步态，左膝ROM受限；强化股四头肌+步态再训练'},routingState:R([11,7,6,8],['completed','completed','completed','completed'])}
];

// ── 场景4：康复指导 ──
var S4_patient = [
  {role:'user',skill:null,skillName:null,content:'医生建议我做康复训练，能帮我制定一个计划吗？',profileUpdate:null,routingState:R([11,9,8],['completed','active','pending'])},
  {role:'system',skill:9,skillName:'康复指导',content:'根据您的情况（双膝骨关节炎，左膝KL III级），为您制定以下个性化康复训练方案（第1周）：\n\n一、股四头肌等长收缩\n- 方法：仰卧位，膝关节伸直，大腿肌肉绷紧，维持5秒后放松\n- 频率：每组15次，每日3组\n\n二、直腿抬高训练\n- 方法：仰卧位，患肢伸直抬高至30°，维持5秒缓慢放下\n- 频率：每组10次，每日3组\n\n三、坐位伸膝训练\n- 方法：坐于椅上，缓慢伸直膝关节至水平，维持3秒\n- 频率：每组10次，每日2组\n\n注意事项：\n- 训练前热敷膝关节10分钟\n- 如出现明显疼痛（VAS>4分）应立即停止\n- 避免深蹲、跑步等高冲击运动',profileUpdate:{rehab:'个性化康复训练方案（第1周）'},routingState:R([11,9,8],['completed','active','pending'])},
  {role:'user',skill:null,skillName:null,content:'做了一周，直腿抬高的时候膝盖有点不舒服',profileUpdate:null,routingState:R([11,9,8],['completed','active','pending'])},
  {role:'system',skill:9,skillName:'康复指导',content:'感谢您的反馈。直腿抬高时膝盖不适可能与抬高角度过大或股四头肌力量不足有关。建议调整方案如下：\n\n调整内容（第2周）：\n1. 直腿抬高角度从30°降低至15°-20°，维持时间缩短至3秒\n2. 每组次数从10次减至8次\n3. 训练前增加5分钟踝泵运动作为热身\n4. 新增：靠墙静蹲（膝关节屈曲不超过30°），每次维持10秒，每组5次，每日2组\n\n如调整后仍有不适，请及时告知，必要时需面诊评估。',profileUpdate:{rehab:'方案已调整（第2周）'},routingState:R([11,9,8],['completed','completed','pending'])},
  {role:'user',skill:null,skillName:null,content:'好多了，还有什么日常生活中需要注意的吗？',profileUpdate:null,routingState:R([11,9,8],['completed','completed','active'])},
  {role:'system',skill:8,skillName:'个性化管理',content:'很高兴训练有改善。结合您的情况，日常生活中请注意以下几点：\n\n1. 体重管理：您目前BMI 26.2，建议通过合理饮食将BMI控制在24以下，每减重1公斤可减轻膝关节约4公斤负荷。\n2. 减少楼梯使用：尽量乘坐电梯，必须走楼梯时侧身缓行，用扶手分担重量。\n3. 注意保暖：避免膝关节受凉，秋冬季可佩戴护膝。\n4. 合适的鞋子：选择有良好缓冲的运动鞋，避免高跟鞋和硬底鞋。\n5. 适度运动：推荐游泳、骑自行车等低冲击运动，每周3-5次，每次30分钟。\n6. 定期复查：建议每3-6个月复查一次，监测病情变化。\n7. 用药提醒：您有高血压病史，如需使用止痛药请咨询医生，避免自行服用NSAIDs。',profileUpdate:null,routingState:R([11,9,8],['completed','completed','completed'])}
];

var S4_doctor = [
  {role:'user',skill:null,skillName:null,content:'请为该患者制定康复训练方案',profileUpdate:null,routingState:R([11,9,8],['completed','active','pending'])},
  {role:'system',skill:9,skillName:'康复指导',content:'基于患者档案（双膝OA，左KL III/右KL II，BMI 26.2，HTN，步态分析示左膝抗痛步态），制定分阶段康复方案：\n\n第一阶段（1-2周）——疼痛控制+基础肌力：\n1. 股四头肌等长收缩：15次×3组/日\n2. 直腿抬高（SLR）：30°，10次×3组/日\n3. 踝泵运动：热身用，20次×2组/日\n4. 冰敷：训练后15min\n\n第二阶段（3-4周）——肌力强化+ROM改善：\n1. 闭链训练：靠墙静蹲（屈膝<45°），10s×10次×2组/日\n2. 侧卧髋外展（臀中肌强化）：15次×3组/日\n3. 坐位伸膝（可加0.5kg踝部负重）：10次×3组/日\n4. 被动屈伸ROM训练：目标左膝0°-120°\n\n第三阶段（5-8周）——功能训练+步态再训练：\n1. 单腿站立平衡训练：30s×5次/日\n2. 台阶训练（10cm台阶）：上下各10次×2组/日\n3. 固定自行车：无阻力，15-20min/日\n4. 步态再训练：重点改善左膝支撑相\n\n评估节点：2周、4周、8周各评估一次（VAS+WOMAC+步态）',profileUpdate:{rehab:'三阶段康复方案（8周）'},routingState:R([11,9,8],['completed','active','pending'])},
  {role:'user',skill:null,skillName:null,content:'患者反馈第1周SLR训练时左膝不适，VAS 3分',profileUpdate:null,routingState:R([11,9,8],['completed','active','pending'])},
  {role:'system',skill:9,skillName:'康复指导',content:'SLR训练诱发VAS 3分疼痛，处于可接受范围（<4分），但需调整以避免加重：\n\n调整方案：\n1. SLR角度降至15°-20°，维持3s，8次×3组/日\n2. 增加训练前热敷15min（替代原10min）\n3. SLR前先做2组等长收缩作为预激活\n4. 训练后即刻冰敷15min\n5. 若调整后VAS仍>3分，暂停SLR，以等长收缩+踝泵替代\n\n注意：训练中VAS>4分应立即停止该动作。下次评估时关注左膝伸展受限是否改善。',profileUpdate:{rehab:'方案已调整：SLR降强度'},routingState:R([11,9,8],['completed','completed','active'])},
  {role:'user',skill:null,skillName:null,content:'调整后效果如何评估？后续随访计划？',profileUpdate:null,routingState:R([11,9,8],['completed','completed','active'])},
  {role:'system',skill:8,skillName:'个性化管理',content:'康复效果评估与随访计划：\n\n评估指标：\n1. 疼痛：VAS评分（静息+活动），目标活动VAS<3分\n2. 功能：WOMAC评分，关注疼痛、僵硬、功能三个维度\n3. ROM：左膝伸展/屈曲角度，目标恢复至0°-120°\n4. 步态：步速、对称性指数、左膝支撑相比例\n5. 肌力：股四头肌等长肌力测试（如有条件）\n\n随访计划：\n- 2周：电话/线上随访，评估疼痛与训练依从性\n- 4周：门诊复评，WOMAC+步态分析，决定是否进入第二阶段\n- 8周：综合评估，复查X线（如需要），调整长期管理策略\n- 3个月/6个月：常规随访，监测病情进展\n\n合并HTN管理：每次随访同步监测血压，如需调整止痛方案需与心内科协商。',profileUpdate:null,routingState:R([11,9,8],['completed','completed','completed'])}
];

// ── 场景映射 ──
var SCENARIOS_PATIENT = [S0_patient, S1_patient, S2_patient, S3_patient, S4_patient];
var SCENARIOS_DOCTOR  = [S0_doctor,  S1_doctor,  S2_doctor,  S3_doctor,  S4_doctor];

// ── DOM ──
var chatMessages = document.getElementById('chatMessages');
var scenarioTabs = document.getElementById('scenarioTabs');
var nextBtn      = document.getElementById('nextBtn');
var routingChain = document.getElementById('routingChain');
var roleToggle   = document.getElementById('roleToggle');
var PROFILE_FIELDS = ['name','age','gender','bmi','chief','history','kl','diagnosis','treatment','rehab'];

// ── 状态 ──
var currentScenario = 0;
var currentStep = -1;
var currentRole = 'patient';
var isAnimating = false;

function getScenarios() { return currentRole === 'doctor' ? SCENARIOS_DOCTOR : SCENARIOS_PATIENT; }
function getBaseProfile() { return currentRole === 'doctor' ? BASE_PROFILE_DOC : BASE_PROFILE; }

// ── 档案 ──
function getProfileEl(f) { return document.getElementById('pf-' + f); }

function resetProfile(prefill) {
  PROFILE_FIELDS.forEach(function(f) {
    var el = getProfileEl(f);
    if (!el) return;
    el.classList.remove('updated');
    if (prefill && prefill[f]) { el.textContent = prefill[f]; el.classList.remove('empty'); }
    else { el.textContent = '--'; el.classList.add('empty'); }
  });
}

function updateProfile(updates) {
  if (!updates) return;
  Object.keys(updates).forEach(function(field) {
    var el = getProfileEl(field);
    if (!el) return;
    el.textContent = updates[field];
    el.classList.remove('empty','updated');
    void el.offsetWidth;
    el.classList.add('updated');
  });
}

// ── 路由链 ──
function renderRoutingChain(routeIds) {
  routingChain.innerHTML = '';
  routeIds.forEach(function(skillId, idx) {
    var node = document.createElement('div');
    node.className = 'route-node';
    node.setAttribute('data-route-idx', idx);
    var circle = document.createElement('div');
    circle.className = 'route-circle rc-' + skillId + ' pending';
    circle.textContent = 'S' + skillId;
    var label = document.createElement('div');
    label.className = 'route-label';
    label.textContent = SKILL_COLORS[skillId] ? SKILL_COLORS[skillId].name : 'Skill ' + skillId;
    node.appendChild(circle);
    node.appendChild(label);
    routingChain.appendChild(node);
    if (idx < routeIds.length - 1) {
      var arrow = document.createElement('div');
      arrow.className = 'route-arrow';
      arrow.setAttribute('data-arrow-idx', idx);
      arrow.innerHTML = '<svg width="22" height="16" viewBox="0 0 22 16" fill="none"><path d="M0 8h18M14 2l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      routingChain.appendChild(arrow);
    }
  });
}

function updateRoutingState(routingState) {
  if (!routingState) return;
  var routeIds = SCENARIO_ROUTES[currentScenario];
  routingState.forEach(function(item, idx) {
    var node = routingChain.querySelector('[data-route-idx="' + idx + '"]');
    if (!node) return;
    var circle = node.querySelector('.route-circle');
    circle.classList.remove('pending','active','completed');
    circle.classList.add(item.status);
    node.classList.toggle('active-node', item.status === 'active');
    if (item.status === 'completed' && idx < routeIds.length - 1) {
      var arrow = routingChain.querySelector('[data-arrow-idx="' + idx + '"]');
      if (arrow) arrow.classList.add('completed-arrow');
    }
  });
}

// ── 消息渲染 ──
function formatContent(text) { return text.replace(/\n/g, '<br>'); }

function createMsgRow(step) {
  var row = document.createElement('div');
  row.className = 'msg-row ' + step.role;
  if (step.skill !== null && step.role !== 'user') {
    var badge = document.createElement('div');
    badge.className = 'skill-badge skill-' + step.skill;
    badge.textContent = 'Skill ' + step.skill + ' \u00b7 ' + step.skillName;
    row.appendChild(badge);
  }
  var bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  bubble.innerHTML = formatContent(step.content);
  row.appendChild(bubble);
  if (step.hasImage) {
    var imgDiv = document.createElement('div');
    imgDiv.className = 'img-placeholder xray-real';
    imgDiv.innerHTML = '<img src="xray.png" alt="\u819d\u5173\u8282X\u7ebf\u6b63\u4f4d\u7247"><span class="img-caption">\u819d\u5173\u8282X\u7ebf\u6b63\u4f4d\u7247</span>';
    row.appendChild(imgDiv);
  }
  if (step.hasVideo) {
    var vidDiv = document.createElement('div');
    vidDiv.className = 'img-placeholder';
    vidDiv.innerHTML = '<svg width="40" height="40" viewBox="0 0 40 40" fill="#90A4AE"><rect x="4" y="4" width="32" height="32" rx="4" stroke="#90A4AE" stroke-width="2" fill="none"/><polygon points="16,12 28,20 16,28" fill="#90A4AE"/></svg>\u6b65\u6001\u89c6\u9891\u6587\u4ef6';
    row.appendChild(vidDiv);
  }
  return row;
}

function createTypingIndicator() {
  var row = document.createElement('div');
  row.className = 'msg-row system';
  var ind = document.createElement('div');
  ind.className = 'typing-indicator';
  ind.innerHTML = '<span></span><span></span><span></span>';
  row.appendChild(ind);
  return row;
}

function scrollToBottom() { chatMessages.scrollTop = chatMessages.scrollHeight; }

// ── 欢迎屏 ──
function showWelcome() {
  chatMessages.innerHTML = '';
  var modeLabel = currentRole === 'doctor' ? '医生模式' : '患者模式';
  var w = document.createElement('div');
  w.className = 'chat-welcome';
  w.innerHTML = '<div class="welcome-icon"><svg width="48" height="48" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="#1976D2" stroke-width="2" fill="#E8F4FD"/><path d="M16 18 Q24 12 32 18 Q34 24 32 30 Q24 36 16 30 Q14 24 16 18Z" fill="#1976D2" opacity="0.2" stroke="#1976D2" stroke-width="1.5"/><circle cx="24" cy="24" r="5" fill="#1976D2"/></svg></div><p>\u8bf7\u70b9\u51fb\u300c\u4e0b\u4e00\u6b65\u300d\u5f00\u59cb\u6a21\u62df\u5bf9\u8bdd</p><p class="welcome-sub">\u5f53\u524d\u573a\u666f\uff1a<strong>' + SCENARIO_NAMES[currentScenario] + '</strong>\uff08' + modeLabel + '\uff09</p>';
  chatMessages.appendChild(w);
}

// ── 下一步 ──
function nextStep() {
  if (isAnimating) return;
  var steps = getScenarios()[currentScenario];
  var nextIdx = currentStep + 1;
  if (nextIdx >= steps.length) return;
  currentStep = nextIdx;
  var step = steps[currentStep];
  var wel = chatMessages.querySelector('.chat-welcome');
  if (wel) wel.remove();
  if (step.role === 'user') {
    chatMessages.appendChild(createMsgRow(step));
    scrollToBottom();
    updateProfile(step.profileUpdate);
    updateRoutingState(step.routingState);
    updateNextBtnState();
    return;
  }
  isAnimating = true;
  var typing = createTypingIndicator();
  chatMessages.appendChild(typing);
  scrollToBottom();
  setTimeout(function() {
    typing.remove();
    chatMessages.appendChild(createMsgRow(step));
    scrollToBottom();
    updateProfile(step.profileUpdate);
    updateRoutingState(step.routingState);
    isAnimating = false;
    updateNextBtnState();
  }, 600);
}

function updateNextBtnState() {
  var steps = getScenarios()[currentScenario];
  nextBtn.classList.toggle('disabled', currentStep >= steps.length - 1);
}

// ── 场景切换 ──
function switchScenario(idx) {
  if (idx === currentScenario && currentStep === -1) return;
  currentScenario = idx;
  currentStep = -1;
  isAnimating = false;
  scenarioTabs.querySelectorAll('.tab').forEach(function(tab) {
    tab.classList.toggle('active', parseInt(tab.getAttribute('data-scenario')) === idx);
  });
  resetProfile(idx === 0 ? null : getBaseProfile());
  renderRoutingChain(SCENARIO_ROUTES[idx]);
  nextBtn.classList.remove('disabled');
  showWelcome();
}

// ── 身份切换 ──
function switchRole(role) {
  if (role === currentRole) return;
  currentRole = role;
  roleToggle.querySelectorAll('.role-btn').forEach(function(btn) {
    btn.classList.toggle('active', btn.getAttribute('data-role') === role);
  });
  currentStep = -1;
  isAnimating = false;
  resetProfile(currentScenario === 0 ? null : getBaseProfile());
  renderRoutingChain(SCENARIO_ROUTES[currentScenario]);
  nextBtn.classList.remove('disabled');
  showWelcome();
}

// ── 事件绑定 ──
nextBtn.addEventListener('click', function() { nextStep(); });
scenarioTabs.addEventListener('click', function(e) {
  var tab = e.target.closest('.tab');
  if (!tab) return;
  var idx = parseInt(tab.getAttribute('data-scenario'));
  if (!isNaN(idx)) switchScenario(idx);
});
roleToggle.addEventListener('click', function(e) {
  var btn = e.target.closest('.role-btn');
  if (!btn) return;
  switchRole(btn.getAttribute('data-role'));
});

// ── 初始化 ──
(function init() {
  resetProfile(null);
  renderRoutingChain(SCENARIO_ROUTES[0]);
  showWelcome();
})();
