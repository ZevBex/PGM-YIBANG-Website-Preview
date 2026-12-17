(() => {
  const ASSET = 'assets/images/';

  // Only model-specific facts supported by supplied PGM materials are populated here.
  // New products should be added as individual records after their model, images and specifications are verified.
  const PRODUCTS = {
    mg088: {
      id: 'mg088',
      model: 'MG088',
      categoryId: 'driver',
      titleEn: 'MG088 Driver',
      titleZh: 'MG088 一号木',
      introEn: 'A PGM driver model presented for product evaluation and OEM / ODM project discussions.',
      introZh: 'PGM 一号木展示型号，可用于产品了解及 OEM / ODM 项目沟通。',
      infoEn: 'MG088 is the first reference product used to establish the PGM × YIBANG product-detail system. This page presents the confirmed model identity and available product imagery. Detailed technical specifications can be supplied and confirmed against the required configuration.',
      infoZh: 'MG088 是 PGM × YIBANG 产品详情系统的首个标准展示型号。本页面展示已确认的型号信息及现有产品图片。具体技术参数可根据客户需求提供资料并进一步确认。',
      specNoteEn: 'Only the model and product category are confirmed on this page. No unverified loft, shaft, material, weight or performance values are published.',
      specNoteZh: '本页面仅展示已确认的型号与产品类别，不添加未经核实的 Loft、杆身、材料、重量或性能参数。',
      images: [
        { src: `${ASSET}category-driver.webp`, alt: 'PGM MG088 driver product reference image' },
        { src: `${ASSET}pgm-mg088-driver-cutout.png`, alt: 'PGM MG088 driver head product image' }
      ],
      specs: [
        { labelEn: 'Model', labelZh: '产品型号', value: 'MG088' },
        { labelEn: 'Product category', labelZh: '产品类别', valueEn: 'Driver', valueZh: '一号木' },
        { labelEn: 'Technical specifications', labelZh: '技术参数', valueEn: 'Available upon project confirmation', valueZh: '根据项目需求确认' }
      ],
      highlights: [],
      customizations: [
        { titleEn: 'Brand Identity', titleZh: '品牌标识', copyEn: 'Discuss logo presentation and brand application for the selected driver model.', copyZh: '沟通所选一号木型号的 LOGO 展示与品牌应用方式。' },
        { titleEn: 'Club Configuration', titleZh: '球杆配置', copyEn: 'Review applicable head, shaft and grip requirements against the selected model.', copyZh: '根据具体型号评估适用的杆头、杆身与握把配置。' },
        { titleEn: 'Packaging', titleZh: '包装方案', copyEn: 'Discuss product packaging and presentation requirements for your market.', copyZh: '沟通适合目标市场的产品包装与呈现需求。' }
      ],
      related: ['fairway', 'hybrid', 'irons']
    },
    pt: {
      id: 'pt',
      model: '#PT',
      categoryId: 'putter',
      titleEn: 'PGM #PT Three-Line Alignment Putter',
      titleZh: 'PGM #PT 三线瞄准推杆',
      introEn: 'A PGM putter featuring a low-CG head and three-line alignment aid. The supplied #PT specification sheet identifies the model setup shown below.',
      introZh: 'PGM #PT 推杆采用低重心杆头与三线瞄准辅助设计。以下参数依据提供的 #PT 产品规格图整理。',
      infoEn: 'The #PT product images and specification sheet identify the model and its listed setup. Values and tolerances below are transcribed from the supplied product specification image.',
      infoZh: '#PT 产品图片及规格表标明了该型号与对应配置。下列数值及公差根据提供的产品规格图片整理。',
      specNoteEn: 'Specifications and tolerances are transcribed from the supplied #PT product sheet. Confirm the current production configuration before order placement.',
      specNoteZh: '参数及公差依据提供的 #PT 产品规格图整理。下单前请再次确认当前生产配置。',
      images: [
        { src: `${ASSET}putter-pt/pt-low-cg-head.jpg`, alt: 'PGM #PT low center of gravity putter head' },
        { src: `${ASSET}putter-pt/pt-three-line-alignment.jpg`, alt: 'PGM #PT three-line putter alignment aid' },
        { src: `${ASSET}putter-pt/pt-headcover.jpg`, alt: 'PGM putter headcover' },
        { src: `${ASSET}putter-pt/pt-specifications-and-grip.jpg`, alt: 'PGM #PT putter specifications and PU grip information' },
        { src: `${ASSET}putter-pt/pt-stepped-steel-shaft.jpg`, alt: 'PGM #PT stepped steel shaft information' }
      ],
      specs: [
        { labelEn: 'Model', labelZh: '产品型号', value: '#PT' },
        { labelEn: 'Lie angle', labelZh: 'Lie 角', value: '72° ±1.5°' },
        { labelEn: 'Loft', labelZh: 'Loft 角', value: '3.5° ±1.5°' },
        { labelEn: 'Head weight', labelZh: '杆头重量', value: '355 g ±3 g' },
        { labelEn: 'Shaft', labelZh: '杆身', valueEn: 'Stepped steel · 95 g ±2 g', valueZh: '有节钢杆身 · 95 g ±2 g' },
        { labelEn: 'Putter grip', labelZh: '推杆握把', valueEn: 'PU · 95 g ±3 g', valueZh: 'PU 握把 · 95 g ±3 g' },
        { labelEn: 'Assembled length', labelZh: '组杆长度', value: '34 in ±1/8 in' }
      ],
      highlights: [
        { titleEn: 'Low-CG Design', titleZh: '低重心设计', copyEn: 'The supplied product visual identifies a low-CG putter head design.', copyZh: '产品资料标明采用低重心推杆杆头设计。' },
        { titleEn: 'Three-Line Alignment', titleZh: '三线瞄准辅助', copyEn: 'A three-line alignment aid is shown in the supplied product images.', copyZh: '提供的产品图片展示了三线瞄准辅助结构。' },
        { titleEn: 'High Forgiveness', titleZh: '高容错设计', copyEn: 'High forgiveness is stated in the supplied product title and product material.', copyZh: '高容错为提供的产品标题及产品资料所述特点。' }
      ],
      customizations: [
        { titleEn: 'Brand Identity', titleZh: '品牌标识', copyEn: 'Discuss logo and brand presentation for the putter and related packaging.', copyZh: '沟通推杆及相关包装的 LOGO 与品牌呈现方式。' },
        { titleEn: 'Shaft & Grip', titleZh: '杆身与握把', copyEn: 'Confirm the required shaft and grip configuration against the #PT specification.', copyZh: '根据 #PT 规格确认所需杆身与握把配置。' },
        { titleEn: 'Headcover & Packaging', titleZh: '杆头套与包装', copyEn: 'Discuss headcover presentation and market-specific packaging requirements.', copyZh: '沟通杆头套呈现方式及目标市场所需包装。' }
      ],
      related: ['wedges', 'irons', 'driver']
    }
  };

  // Category records provide a useful range-level page while model-specific data is being confirmed.
  // Their parameter rows are field guides only; they do not imply that every model has the same values.
  const CATEGORIES = {
    driver: {
      id: 'driver', categoryEn: 'Driver', categoryZh: '一号木', titleEn: 'PGM Driver Range', titleZh: 'PGM 一号木系列',
      image: `${ASSET}category-driver.webp`,
      introEn: 'Explore the PGM driver range. Model-level construction, shaft and setup details are confirmed against each selected model.',
      introZh: '了解 PGM 一号木系列。杆头结构、杆身与具体配置均根据所选型号确认。',
      infoEn: 'This range page provides a starting point for driver enquiries. Select a specific model to review its confirmed product information and specifications.',
      infoZh: '本系列页面用于开启一号木产品咨询。选择具体型号后，可进一步查看该型号已确认的产品信息与技术参数。',
      fields: ['Loft', 'Head construction', 'Face design / material', 'Shaft material', 'Flex', 'Club length', 'Head weight', 'Grip'],
      related: ['fairway', 'hybrid', 'irons'],
      customizations: ['Brand identity', 'Head & shaft configuration', 'Packaging']
    },
    fairway: {
      id: 'fairway', categoryEn: 'Fairway Woods', categoryZh: '球道木', titleEn: 'PGM Fairway Woods', titleZh: 'PGM 球道木系列',
      image: `${ASSET}category-fairway.webp`,
      introEn: 'Explore PGM fairway wood options. Loft, shaft and other setup details are confirmed by model.',
      introZh: '了解 PGM 球道木系列。Loft、杆身及其他配置根据具体型号确认。',
      infoEn: 'This category page outlines the information used to review a fairway wood project. Final values and available options are confirmed against the selected model.',
      infoZh: '本类别页面列出球道木项目常用的选型信息。最终参数与可选配置需根据具体型号确认。',
      fields: ['Loft', 'Head construction', 'Face material / design', 'Shaft material', 'Flex', 'Club length', 'Head weight', 'Grip'],
      related: ['driver', 'hybrid', 'irons'],
      customizations: ['Brand identity', 'Shaft & grip configuration', 'Packaging']
    },
    hybrid: {
      id: 'hybrid', categoryEn: 'Hybrids', categoryZh: '铁木杆', titleEn: 'PGM Hybrid Range', titleZh: 'PGM 铁木杆系列',
      image: `${ASSET}category-hybrid.webp`,
      introEn: 'Explore PGM hybrid options. Product composition and setup details are confirmed against each model.',
      introZh: '了解 PGM 铁木杆系列。产品结构与具体配置均根据型号确认。',
      infoEn: 'This category page provides a framework for discussing hybrid models, component choices and model-specific specifications.',
      infoZh: '本类别页面用于沟通铁木杆型号、部件选择及各型号对应的技术参数。',
      fields: ['Loft', 'Head construction', 'Head material', 'Shaft material', 'Flex', 'Club length', 'Head weight', 'Grip'],
      related: ['driver', 'fairway', 'irons'],
      customizations: ['Brand identity', 'Shaft & grip configuration', 'Packaging']
    },
    irons: {
      id: 'irons', categoryEn: 'Irons', categoryZh: '铁杆', titleEn: 'PGM Iron Range', titleZh: 'PGM 铁杆系列',
      image: `${ASSET}category-irons.webp`,
      introEn: 'Explore PGM iron models and set configurations. Head construction, shaft and set composition are confirmed per model.',
      introZh: '了解 PGM 铁杆型号与套杆配置。杆头结构、杆身及套杆组成均根据具体型号确认。',
      infoEn: 'Iron specifications vary by model and set configuration. The fields below show the information that can be reviewed during product selection.',
      infoZh: '铁杆参数会因型号及套杆配置而不同。以下字段用于产品选型时核对相关信息。',
      fields: ['Set composition', 'Head construction', 'Head material', 'Shaft type / material', 'Flex', 'Lie / Loft', 'Club length', 'Grip'],
      related: ['wedges', 'hybrid', 'driver'],
      customizations: ['Brand identity', 'Set & component configuration', 'Packaging']
    },
    wedges: {
      id: 'wedges', categoryEn: 'Wedges', categoryZh: '挖起杆', titleEn: 'PGM Wedge Range', titleZh: 'PGM 挖起杆系列',
      image: `${ASSET}category-wedges.webp`,
      introEn: 'Explore PGM wedge options. Loft, sole, bounce and finish details are confirmed by model.',
      introZh: '了解 PGM 挖起杆系列。Loft、杆底、反弹角与表面处理根据具体型号确认。',
      infoEn: 'This category page provides a framework for reviewing wedge specifications and configuration requirements by model.',
      infoZh: '本类别页面用于按型号核对挖起杆规格与配置需求。',
      fields: ['Loft', 'Bounce', 'Sole / grind', 'Head material', 'Finish', 'Shaft', 'Grip'],
      related: ['irons', 'putter', 'hybrid'],
      customizations: ['Brand identity', 'Head finish & configuration', 'Packaging']
    },
    putter: {
      id: 'putter', categoryEn: 'Putters', categoryZh: '推杆', titleEn: 'PGM Putter Range', titleZh: 'PGM 推杆系列',
      image: `${ASSET}category-putter.webp`,
      introEn: 'Explore PGM putter models, including the #PT three-line alignment reference. Specifications are confirmed by model.',
      introZh: '了解 PGM 推杆型号，包括 #PT 三线瞄准参考款。具体规格根据型号确认。',
      infoEn: 'Putter head shape, weight, lie, loft, shaft, grip and assembled length may vary by model. Review the relevant product sheet for confirmed values.',
      infoZh: '推杆的杆头形状、重量、Lie、Loft、杆身、握把及组杆长度可能因型号而不同，请以对应产品规格表为准。',
      fields: ['Head shape', 'Head material / finish', 'Head weight', 'Lie angle', 'Loft', 'Shaft', 'Grip', 'Assembled length'],
      related: ['wedges', 'irons', 'driver'],
      customizations: ['Brand identity', 'Shaft & grip configuration', 'Headcover & packaging']
    },
    shafts: {
      id: 'shafts', categoryEn: 'Shafts', categoryZh: '杆身', titleEn: 'PGM Golf Shafts', titleZh: 'PGM 高尔夫杆身',
      image: `${ASSET}category-shafts.webp`,
      introEn: 'Explore shaft options for golf club builds. Material, flex, weight and related specifications are confirmed by model.',
      introZh: '了解适用于球杆组装的杆身系列。材料、硬度、重量及相关参数根据具体型号确认。',
      infoEn: 'Shaft specifications are model-specific. Use the fields below as a guide when comparing shaft options for a club build.',
      infoZh: '杆身参数以具体型号为准。以下字段可用于球杆配置时比较不同杆身方案。',
      fields: ['Model / series', 'Material', 'Flex', 'Weight', 'Torque', 'Kick point', 'Length'],
      related: ['driver', 'fairway', 'hybrid'],
      customizations: ['Brand graphics', 'Shaft specification review', 'Packaging']
    },
    grips: {
      id: 'grips', categoryEn: 'Grips', categoryZh: '握把', titleEn: 'PGM Golf Grips', titleZh: 'PGM 高尔夫握把',
      image: `${ASSET}category-grips.webp`,
      introEn: 'Explore PGM grip options. Material, weight, size, texture and branding details are confirmed by model.',
      introZh: '了解 PGM 高尔夫握把系列。材料、重量、尺寸、纹理及品牌标识根据具体型号确认。',
      infoEn: 'Grip options may differ by product and club type. Confirm the exact material, weight and dimensions for the selected model.',
      infoZh: '握把方案会因产品及球杆类型而不同。具体材料、重量与尺寸需按所选型号确认。',
      fields: ['Grip model', 'Material', 'Weight', 'Size / core', 'Texture', 'Colour', 'Branding'],
      related: ['driver', 'irons', 'putter'],
      customizations: ['Logo application', 'Material & texture review', 'Packaging']
    },
    bags: {
      id: 'bags', categoryEn: 'Bags & Accessories', categoryZh: '球包与配件', titleEn: 'PGM Bags & Accessories', titleZh: 'PGM 球包与配件',
      image: `${ASSET}category-bags-accessories.webp`,
      introEn: 'Explore PGM golf bags and supporting accessories. Product type, structure, materials and customization details are confirmed by item.',
      introZh: '了解 PGM 高尔夫球包与配套配件。产品类型、结构、材料及定制细节根据具体产品确认。',
      infoEn: 'This category covers a range of bag and accessory products. Dimensions, materials, capacity and structure should be reviewed against the selected item.',
      infoZh: '本类别涵盖不同球包及配件产品。尺寸、材料、容量与结构需根据具体产品核对。',
      fields: ['Product type', 'Material', 'Divider configuration', 'Pocket layout', 'Dimensions', 'Weight', 'Branding / packaging'],
      related: ['driver', 'putter', 'irons'],
      customizations: ['Logo & brand application', 'Material & structure review', 'Packaging']
    }
  };

  let RELATED_PRODUCTS = null;
  // Local product export
  Object.assign(PRODUCTS, {"managed-mtg088": {"model": "MtG088", "titleZh": "MtG088 \u7537\u58eb\u9ad8\u5c14\u592b\u7403\u6746\u5957\u88c5", "titleEn": "MtG088 Men\u2019s Golf Club Set", "introZh": "PGM20\u5468\u5e74\u9650\u91cf\u7248\u9ad8\u5c14\u592b\u7403\u6746\u5168\u5957\u7537\u58eb\u78b3\u7ea4\u7ef4\u5957\u674613\u652f\u9ad8\u7aef\u793c\u54c1\u5957\u88c5", "introEn": "PGM 20th Anniversary Limited Edition Men\u2019s Golf Club Set \u2013 13-Piece Carbon Fiber Club Collection (Premium Gift Set)", "categoryId": "golf-set", "id": "managed-mtg088", "images": [{"src": "assets/images/managed-products/managed-mtg088/efcbb8ac2122acb15b2c7d6c575eeb57038324252c1035f3f11c286259af0f90.jpg", "alt": "MtG088 Men\u2019s Golf Club Set"}, {"src": "assets/images/managed-products/managed-mtg088/4b528ea1a2dcbe62a0bff7fdb1497f50d63eca803daa56a19a4a0ab4bba2ec59.jpg", "alt": "MtG088 Men\u2019s Golf Club Set"}, {"src": "assets/images/managed-products/managed-mtg088/8f33b2911eef9772343c3a486aaadbeb8ec427f871d079276b4e2f898305d438.jpg", "alt": "MtG088 Men\u2019s Golf Club Set"}, {"src": "assets/images/managed-products/managed-mtg088/11daa065107c072f772784e7aebe8ec3c7fe6231bcaf5b72af61a785fdc0f19f.jpg", "alt": "MtG088 Men\u2019s Golf Club Set"}, {"src": "assets/images/managed-products/managed-mtg088/b67e61d0cda1e5d016b4cefec407b880f5edf6522d8acab8d30ff13637670afe.jpg", "alt": "MtG088 Men\u2019s Golf Club Set"}, {"src": "assets/images/managed-products/managed-mtg088/c549c4958ed071f87943cca9fb780a99e38ff974ad90b46be6b3d4653b036d9e.jpg", "alt": "MtG088 Men\u2019s Golf Club Set"}, {"src": "assets/images/managed-products/managed-mtg088/d86af1a662c6d6c4492811af33b7f2e0c5423a0c5c360c29e9707a7b1144635f.jpg", "alt": "MtG088 Men\u2019s Golf Club Set"}], "videos": [{"src": "https://play.video.alibaba.com/global/play/6000322552192.mp4?dft=hd"}], "specs": [{"labelEn": "Model", "labelZh": "\u4ea7\u54c1\u578b\u53f7", "value": "MtG088", "valueZh": "MtG088", "valueEn": "MtG088"}, {"labelEn": "Category", "labelZh": "\u7c7b\u522b", "valueEn": "Golf Set", "valueZh": "\u5957\u6746"}], "localizedPhotos": {"zh": [], "en": [{"src": "assets/images/managed-products/managed-mtg088/efcbb8ac2122acb15b2c7d6c575eeb57038324252c1035f3f11c286259af0f90.jpg", "alt": "MtG088 Men\u2019s Golf Club Set"}, {"src": "assets/images/managed-products/managed-mtg088/4b528ea1a2dcbe62a0bff7fdb1497f50d63eca803daa56a19a4a0ab4bba2ec59.jpg", "alt": "MtG088 Men\u2019s Golf Club Set"}, {"src": "assets/images/managed-products/managed-mtg088/8f33b2911eef9772343c3a486aaadbeb8ec427f871d079276b4e2f898305d438.jpg", "alt": "MtG088 Men\u2019s Golf Club Set"}, {"src": "assets/images/managed-products/managed-mtg088/11daa065107c072f772784e7aebe8ec3c7fe6231bcaf5b72af61a785fdc0f19f.jpg", "alt": "MtG088 Men\u2019s Golf Club Set"}, {"src": "assets/images/managed-products/managed-mtg088/b67e61d0cda1e5d016b4cefec407b880f5edf6522d8acab8d30ff13637670afe.jpg", "alt": "MtG088 Men\u2019s Golf Club Set"}, {"src": "assets/images/managed-products/managed-mtg088/c549c4958ed071f87943cca9fb780a99e38ff974ad90b46be6b3d4653b036d9e.jpg", "alt": "MtG088 Men\u2019s Golf Club Set"}, {"src": "assets/images/managed-products/managed-mtg088/d86af1a662c6d6c4492811af33b7f2e0c5423a0c5c360c29e9707a7b1144635f.jpg", "alt": "MtG088 Men\u2019s Golf Club Set"}]}, "relatedProducts": [], "specContent": null, "specOptions": [{"titleZh": "\u989c\u8272", "titleEn": "Color", "choices": [{"labelZh": "\u9ed1\u8272", "labelEn": "Black", "images": {"zh": {"src": "assets/images/managed-products/managed-mtg088/4b528ea1a2dcbe62a0bff7fdb1497f50d63eca803daa56a19a4a0ab4bba2ec59.jpg"}, "en": {"src": "assets/images/managed-products/managed-mtg088/4b528ea1a2dcbe62a0bff7fdb1497f50d63eca803daa56a19a4a0ab4bba2ec59.jpg"}}}, {"labelZh": "WOOD", "labelEn": "WOOD", "images": {"zh": {"src": "assets/images/managed-products/managed-mtg088/11daa065107c072f772784e7aebe8ec3c7fe6231bcaf5b72af61a785fdc0f19f.jpg"}, "en": {"src": "assets/images/managed-products/managed-mtg088/11daa065107c072f772784e7aebe8ec3c7fe6231bcaf5b72af61a785fdc0f19f.jpg"}}}]}], "infoEn": "PGM 20th Anniversary Limited Edition Men\u2019s Golf Club Set \u2013 13-Piece Carbon Fiber Club Collection (Premium Gift Set)", "infoZh": "PGM20\u5468\u5e74\u9650\u91cf\u7248\u9ad8\u5c14\u592b\u7403\u6746\u5168\u5957\u7537\u58eb\u78b3\u7ea4\u7ef4\u5957\u674613\u652f\u9ad8\u7aef\u793c\u54c1\u5957\u88c5", "specNoteEn": "Confirm the current configuration before ordering.", "specNoteZh": "\u4e0b\u5355\u524d\u8bf7\u786e\u8ba4\u5f53\u524d\u4f9b\u8d27\u914d\u7f6e\u3002", "highlights": [], "configuration": {"titleZh": "", "titleEn": "", "introZh": "", "introEn": "", "cards": [{"titleZh": "\u54c1\u724c\u6807\u8bc6", "titleEn": "Brand identity", "copyZh": "\u6c9f\u901a\u6240\u9009\u5957\u6746\u4ea7\u54c1\u7684 LOGO \u4f4d\u7f6e\u4e0e\u54c1\u724c\u5448\u73b0\u65b9\u5f0f\u3002", "copyEn": "Discuss logo placement and brand presentation for the selected golf set product."}, {"titleZh": "\u5957\u6746\u4e0e\u90e8\u4ef6\u914d\u7f6e", "titleEn": "Set & component configuration", "copyZh": "\u6839\u636e\u6240\u9009\u5957\u6746\u578b\u53f7\uff0c\u8bc4\u4f30\u9002\u7528\u9009\u9879\u5e76\u786e\u8ba4\u53ef\u63d0\u4f9b\u7684\u914d\u7f6e\u3002", "copyEn": "Review applicable options and confirm the available configuration against the selected golf set model."}, {"titleZh": "\u6746\u5934\u5957\u4e0e\u5305\u88c5", "titleEn": "Headcover & packaging", "copyZh": "\u6838\u5bf9\u6240\u9009\u578b\u53f7\u7684\u5305\u88c5\u3001\u4ea7\u54c1\u5448\u73b0\u53ca\u76f8\u5173\u914d\u4ef6\u9700\u6c42\u3002", "copyEn": "Review packaging, presentation and related accessory requirements for the selected model."}]}, "customizations": [], "related": ["driver", "fairway", "hybrid"]}, "mg088": {"model": "MG088", "titleZh": "MG088 \u4e00\u53f7\u6728", "titleEn": "MG088 Driver", "introZh": "PGM \u4e00\u53f7\u6728\u5c55\u793a\u578b\u53f7\uff0c\u53ef\u7528\u4e8e\u4ea7\u54c1\u4e86\u89e3\u53ca OEM / ODM \u9879\u76ee\u6c9f\u901a\u3002", "introEn": "A PGM driver model presented for product evaluation and OEM / ODM project discussions.", "categoryId": "driver", "id": "mg088", "images": [{"src": "assets/images/managed-products/mg088/0e020a7e4a281a5bb6c85c02ae5c7dc546c2f86042ff0d8eb9a086ff081be056.jpg", "alt": "MG088 Driver"}, {"src": "assets/images/managed-products/mg088/ed1e7b19c76d39b9381388c4b222281bc54eafbb25b7622899f055a8afbe0523.jpg", "alt": "MG088 Driver"}, {"src": "assets/images/managed-products/mg088/ffeb8b669d5c8dc16b5bba90c704793b1d26702fc2e4887a58f4a6845f20e8f0.jpg", "alt": "MG088 Driver"}, {"src": "assets/images/managed-products/mg088/5af5cea55d4a93ac3dd84a783267cef098954b7778ab4d539895f9f5634776bc.jpg", "alt": "MG088 Driver"}], "videos": [{"src": "https://play.video.alibaba.com/global/play/6000322674029.mp4?dft=hd"}], "specs": [{"labelEn": "Model", "labelZh": "\u4ea7\u54c1\u578b\u53f7", "value": "MG088", "valueZh": "MG088", "valueEn": "MG088"}, {"labelEn": "Product category", "labelZh": "\u4ea7\u54c1\u7c7b\u522b", "valueEn": "Drivers", "valueZh": "\u4e00\u53f7\u6728"}, {"labelEn": "Technical specifications", "labelZh": "\u6280\u672f\u53c2\u6570", "valueEn": "Available upon project confirmation", "valueZh": "\u6839\u636e\u9879\u76ee\u9700\u6c42\u786e\u8ba4"}], "localizedPhotos": {"zh": [], "en": [{"src": "assets/images/managed-products/mg088/0e020a7e4a281a5bb6c85c02ae5c7dc546c2f86042ff0d8eb9a086ff081be056.jpg", "alt": "MG088 Driver"}, {"src": "assets/images/managed-products/mg088/ed1e7b19c76d39b9381388c4b222281bc54eafbb25b7622899f055a8afbe0523.jpg", "alt": "MG088 Driver"}, {"src": "assets/images/managed-products/mg088/ffeb8b669d5c8dc16b5bba90c704793b1d26702fc2e4887a58f4a6845f20e8f0.jpg", "alt": "MG088 Driver"}, {"src": "assets/images/managed-products/mg088/5af5cea55d4a93ac3dd84a783267cef098954b7778ab4d539895f9f5634776bc.jpg", "alt": "MG088 Driver"}]}, "relatedProducts": [], "specContent": null, "specOptions": [], "infoEn": "MG088 is the first reference product used to establish the PGM \u00d7 YIBANG product-detail system. This page presents the confirmed model identity and available product imagery. Detailed technical specifications can be supplied and confirmed against the required configuration.", "infoZh": "MG088 \u662f PGM \u00d7 YIBANG \u4ea7\u54c1\u8be6\u60c5\u7cfb\u7edf\u7684\u9996\u4e2a\u6807\u51c6\u5c55\u793a\u578b\u53f7\u3002\u672c\u9875\u9762\u5c55\u793a\u5df2\u786e\u8ba4\u7684\u578b\u53f7\u4fe1\u606f\u53ca\u73b0\u6709\u4ea7\u54c1\u56fe\u7247\u3002\u5177\u4f53\u6280\u672f\u53c2\u6570\u53ef\u6839\u636e\u5ba2\u6237\u9700\u6c42\u63d0\u4f9b\u8d44\u6599\u5e76\u8fdb\u4e00\u6b65\u786e\u8ba4\u3002", "specNoteEn": "Only the model and product category are confirmed on this page. No unverified loft, shaft, material, weight or performance values are published.", "specNoteZh": "\u672c\u9875\u9762\u4ec5\u5c55\u793a\u5df2\u786e\u8ba4\u7684\u578b\u53f7\u4e0e\u4ea7\u54c1\u7c7b\u522b\uff0c\u4e0d\u6dfb\u52a0\u672a\u7ecf\u6838\u5b9e\u7684 Loft\u3001\u6746\u8eab\u3001\u6750\u6599\u3001\u91cd\u91cf\u6216\u6027\u80fd\u53c2\u6570\u3002", "highlights": [], "configuration": {"titleZh": "\u6c9f\u901a\u8fd9\u6b3e\u4ea7\u54c1\u7684\n\u914d\u7f6e\u9700\u6c42\u3002", "titleEn": "Discuss how to configure\nthis product.", "introZh": "\u4ee5\u4e0b\u662f\u5f53\u524d\u578b\u53f7\u6216\u7cfb\u5217\u7684\u914d\u7f6e\u6c9f\u901a\u65b9\u5411\uff0c\u5b9e\u9645\u9009\u9879\u9700\u5728\u6c9f\u901a\u540e\u786e\u8ba4\u3002", "introEn": "Use these points to discuss the selected model or range. Available options are confirmed for each enquiry.", "cards": [{"titleZh": "\u54c1\u724c\u6807\u8bc6", "titleEn": "Brand Identity", "copyZh": "\u6c9f\u901a\u6240\u9009\u4e00\u53f7\u6728\u578b\u53f7\u7684 LOGO \u5c55\u793a\u4e0e\u54c1\u724c\u5e94\u7528\u65b9\u5f0f\u3002", "copyEn": "Discuss logo presentation and brand application for the selected driver model."}, {"titleZh": "\u7403\u6746\u914d\u7f6e", "titleEn": "Club Configuration", "copyZh": "\u6839\u636e\u5177\u4f53\u578b\u53f7\u8bc4\u4f30\u9002\u7528\u7684\u6746\u5934\u3001\u6746\u8eab\u4e0e\u63e1\u628a\u914d\u7f6e\u3002", "copyEn": "Review applicable head, shaft and grip requirements against the selected model."}, {"titleZh": "\u5305\u88c5\u65b9\u6848", "titleEn": "Packaging", "copyZh": "\u6c9f\u901a\u9002\u5408\u76ee\u6807\u5e02\u573a\u7684\u4ea7\u54c1\u5305\u88c5\u4e0e\u5448\u73b0\u9700\u6c42\u3002", "copyEn": "Discuss product packaging and presentation requirements for your market."}]}, "customizations": [{"titleEn": "Brand Identity", "titleZh": "\u54c1\u724c\u6807\u8bc6", "copyEn": "Discuss logo presentation and brand application for the selected driver model.", "copyZh": "\u6c9f\u901a\u6240\u9009\u4e00\u53f7\u6728\u578b\u53f7\u7684 LOGO \u5c55\u793a\u4e0e\u54c1\u724c\u5e94\u7528\u65b9\u5f0f\u3002"}, {"titleEn": "Club Configuration", "titleZh": "\u7403\u6746\u914d\u7f6e", "copyEn": "Review applicable head, shaft and grip requirements against the selected model.", "copyZh": "\u6839\u636e\u5177\u4f53\u578b\u53f7\u8bc4\u4f30\u9002\u7528\u7684\u6746\u5934\u3001\u6746\u8eab\u4e0e\u63e1\u628a\u914d\u7f6e\u3002"}, {"titleEn": "Packaging", "titleZh": "\u5305\u88c5\u65b9\u6848", "copyEn": "Discuss product packaging and presentation requirements for your market.", "copyZh": "\u6c9f\u901a\u9002\u5408\u76ee\u6807\u5e02\u573a\u7684\u4ea7\u54c1\u5305\u88c5\u4e0e\u5448\u73b0\u9700\u6c42\u3002"}], "related": ["fairway", "hybrid", "irons"]}, "pt": {"id": "pt", "showOnSite": false}, "managed-mmtg108": {"model": "MMTG108", "titleZh": "MMTG108\u5c0f\u9e1f\u7cfb\u5217\u9ad8\u5c14\u592b\u7403\u6746\u5168\u5957", "titleEn": "MMTG108 \"Little Bird\" Series Complete Golf Club Set", "introZh": "PGM\u5c0f\u9e1f\u7cfb\u5217\u9ad8\u5c14\u592b\u7403\u6746\u5168\u5957\u521d\u5b66\u8fdb\u9636\u7537\u58eb\u5957\u6746\u949b\u5408\u91d1\u4e00\u53f7\u672812\u652f\u88c5", "introEn": "PGM \"Little Bird\" Series Men\u2019s Complete Golf Club Set for Beginners and Intermediate Players \u2013 Includes Titanium Driver (12-Club Set)", "categoryId": "golf-set", "id": "managed-mmtg108", "images": [{"src": "assets/images/managed-products/managed-mmtg108/cfbcfb8e5595d3a0ab320fff36246d2eca4eecc84e7ede93d7aecb839a27616d.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}, {"src": "assets/images/managed-products/managed-mmtg108/11e0429c221e44884bf093667d06b9f8722434e6234951afa76fcaafcccff47c.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}, {"src": "assets/images/managed-products/managed-mmtg108/009f0b37153c11061056d9205dcd0f5eb59631ea52618ec7d4767a9dc4f5abf5.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}, {"src": "assets/images/managed-products/managed-mmtg108/923e47702b72ea4724e4050ff783bd2c14ce06b6f53b9238ac20e262eac76047.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}, {"src": "assets/images/managed-products/managed-mmtg108/84c337e4a638ed8f34df7d72134c4e0bbdbe5e44fecec5cf112fb4764ae47f32.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}, {"src": "assets/images/managed-products/managed-mmtg108/30f4ef3636a7114bf3dc8ce99bdada2a3f3f2b3d6c2b9a268b683b06f5a11f1f.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}, {"src": "assets/images/managed-products/managed-mmtg108/2e6933eef12d7d1bbec07c469cc7c07489359cb4d9ee6ba89ee9d67dd8ab44c6.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}, {"src": "assets/images/managed-products/managed-mmtg108/9373975360b644010b289634bf960dd2771aa5743e894327ff2519677b5a36ef.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}, {"src": "assets/images/managed-products/managed-mmtg108/b166a16fb54e8805a6788c380ba0d70fa7e88b07f5738b55d1678432f4cb9dd4.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}, {"src": "assets/images/managed-products/managed-mmtg108/62649a1921f406a4c6e9db387fde48f2f68fd8d70c2008dbccfccb26b0f71003.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}], "videos": [{"src": "https://video-zb.cloudvideocdn.taobao.com/89a54062ab7c6cd3/1d42bc0f8d3d5df8/20261125_458f25e069c22b37_1927714019934862_543553334737749_published_mp4_264_hd_taobao.mp4?auth_key=1797378568-0-0-f0a852baa254331542114a597b2468e0&biz=feeds-701be789bf860119&t=2147826417973185688622325e27ec&w=720&h=720&e=hd&b=shopcenter&p=shopcenter_detail_pc&tr=mp4-264-hd&iss=false&v=taobao_v3"}], "specs": [{"labelEn": "Model", "labelZh": "\u4ea7\u54c1\u578b\u53f7", "value": "MMTG108", "valueZh": "MMTG108", "valueEn": "MMTG108"}, {"labelEn": "Category", "labelZh": "\u7c7b\u522b", "valueEn": "Golf Set", "valueZh": "\u5957\u6746"}], "localizedPhotos": {"zh": [], "en": [{"src": "assets/images/managed-products/managed-mmtg108/cfbcfb8e5595d3a0ab320fff36246d2eca4eecc84e7ede93d7aecb839a27616d.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}, {"src": "assets/images/managed-products/managed-mmtg108/11e0429c221e44884bf093667d06b9f8722434e6234951afa76fcaafcccff47c.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}, {"src": "assets/images/managed-products/managed-mmtg108/009f0b37153c11061056d9205dcd0f5eb59631ea52618ec7d4767a9dc4f5abf5.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}, {"src": "assets/images/managed-products/managed-mmtg108/923e47702b72ea4724e4050ff783bd2c14ce06b6f53b9238ac20e262eac76047.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}, {"src": "assets/images/managed-products/managed-mmtg108/84c337e4a638ed8f34df7d72134c4e0bbdbe5e44fecec5cf112fb4764ae47f32.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}, {"src": "assets/images/managed-products/managed-mmtg108/30f4ef3636a7114bf3dc8ce99bdada2a3f3f2b3d6c2b9a268b683b06f5a11f1f.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}, {"src": "assets/images/managed-products/managed-mmtg108/2e6933eef12d7d1bbec07c469cc7c07489359cb4d9ee6ba89ee9d67dd8ab44c6.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}, {"src": "assets/images/managed-products/managed-mmtg108/9373975360b644010b289634bf960dd2771aa5743e894327ff2519677b5a36ef.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}, {"src": "assets/images/managed-products/managed-mmtg108/b166a16fb54e8805a6788c380ba0d70fa7e88b07f5738b55d1678432f4cb9dd4.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}, {"src": "assets/images/managed-products/managed-mmtg108/62649a1921f406a4c6e9db387fde48f2f68fd8d70c2008dbccfccb26b0f71003.jpg", "alt": "MMTG108 \"Little Bird\" Series Complete Golf Club Set"}]}, "relatedProducts": [], "specContent": null, "specOptions": [], "infoEn": "PGM \"Little Bird\" Series Men\u2019s Complete Golf Club Set for Beginners and Intermediate Players \u2013 Includes Titanium Driver (12-Club Set)", "infoZh": "PGM\u5c0f\u9e1f\u7cfb\u5217\u9ad8\u5c14\u592b\u7403\u6746\u5168\u5957\u521d\u5b66\u8fdb\u9636\u7537\u58eb\u5957\u6746\u949b\u5408\u91d1\u4e00\u53f7\u672812\u652f\u88c5", "specNoteEn": "Confirm the current configuration before ordering.", "specNoteZh": "\u4e0b\u5355\u524d\u8bf7\u786e\u8ba4\u5f53\u524d\u4f9b\u8d27\u914d\u7f6e\u3002", "highlights": [], "configuration": {"titleZh": "", "titleEn": "", "introZh": "", "introEn": "", "cards": [{"titleZh": "\u54c1\u724c\u6807\u8bc6", "titleEn": "Brand identity", "copyZh": "\u6c9f\u901a\u6240\u9009\u5957\u6746\u4ea7\u54c1\u7684 LOGO \u4f4d\u7f6e\u4e0e\u54c1\u724c\u5448\u73b0\u65b9\u5f0f\u3002", "copyEn": "Discuss logo placement and brand presentation for the selected golf set product."}, {"titleZh": "\u5957\u6746\u4e0e\u90e8\u4ef6\u914d\u7f6e", "titleEn": "Set & component configuration", "copyZh": "\u6839\u636e\u6240\u9009\u5957\u6746\u578b\u53f7\uff0c\u8bc4\u4f30\u9002\u7528\u9009\u9879\u5e76\u786e\u8ba4\u53ef\u63d0\u4f9b\u7684\u914d\u7f6e\u3002", "copyEn": "Review applicable options and confirm the available configuration against the selected golf set model."}, {"titleZh": "\u6746\u5934\u5957\u4e0e\u5305\u88c5", "titleEn": "Headcover & packaging", "copyZh": "\u6838\u5bf9\u6240\u9009\u578b\u53f7\u7684\u5305\u88c5\u3001\u4ea7\u54c1\u5448\u73b0\u53ca\u76f8\u5173\u914d\u4ef6\u9700\u6c42\u3002", "copyEn": "Review packaging, presentation and related accessory requirements for the selected model."}]}, "customizations": [], "related": []}, "managed-mmtg113": {"model": "MMTG113", "titleZh": "MMTG113\u9ad8\u5c14\u592b\u7403\u6746\u5168\u5957\u7537\u58eb\u9ad8\u7aef\u804c\u4e1a\u5957\u6746", "titleEn": "MMTG113 Men\u2019s Premium Professional Golf Club Set (Full Set)", "introZh": "PGM\u9ad8\u5c14\u592b\u7403\u6746\u5168\u5957\u7537\u58eb\u9ad8\u7aef\u804c\u4e1a\u5957\u6746\u949b\u5408\u91d1\u9ad8\u53cd\u5f39\u4e00\u53f7\u6728\u78b3\u7d20\u6746", "introEn": "PGM Men\u2019s Premium Professional Golf Club Set \u2013 Featuring a High-COR Titanium Driver and Carbon-Shafted Clubs", "categoryId": "golf-set", "id": "managed-mmtg113", "images": [{"src": "assets/images/managed-products/managed-mmtg113/77f09b3473288370924f5e3bef987d09cdb1dabe58e8a53fea0f35f795c91ad4.jpg", "alt": "MMTG113 Men\u2019s Premium Professional Golf Club Set (Full Set)"}, {"src": "assets/images/managed-products/managed-mmtg113/8fc3abc83747d04952d76251130701f20fc7e6231691c523f799e2503c78cd0e.jpg", "alt": "MMTG113 Men\u2019s Premium Professional Golf Club Set (Full Set)"}, {"src": "assets/images/managed-products/managed-mmtg113/cf427033d42e5d135e5f1bfba8987d94bf712594f7ea925e5d8eadcd36d8e0e4.jpg", "alt": "MMTG113 Men\u2019s Premium Professional Golf Club Set (Full Set)"}, {"src": "assets/images/managed-products/managed-mmtg113/5c392a8b8ac497c775c999c488b54cb39589fe8e2af328b91f36eecc522db80b.jpg", "alt": "MMTG113 Men\u2019s Premium Professional Golf Club Set (Full Set)"}, {"src": "assets/images/managed-products/managed-mmtg113/1b6cd2050f3b727e10042ab13c02678ab69133ef43fb22ffa6a9f49d5b4055b2.jpg", "alt": "MMTG113 Men\u2019s Premium Professional Golf Club Set (Full Set)"}, {"src": "assets/images/managed-products/managed-mmtg113/8da23e5344a3a1ed3d71bf099feed41c9783eed2e4c48bea465f0df548a36020.jpg", "alt": "MMTG113 Men\u2019s Premium Professional Golf Club Set (Full Set)"}], "videos": [{"src": "https://video-zb.cloudvideocdn.taobao.com/89a54062ab7c6cd3/ad351e10dc5c9caf/20261118_2354647f721f57a2_4222749293623898_539254399022446_published_mp4_264_hd_taobao.mp4?auth_key=1797378810-0-0-b8b76aaabfa82a6bb7c5f5537d210938&biz=feeds-fa82a9c09b36927f&t=213e00a617973188107643295e2162&w=720&h=720&e=hd&b=shopcenter&p=shopcenter_detail_pc&tr=mp4-264-hd&iss=false&v=taobao_v3"}], "specs": [{"labelEn": "Model", "labelZh": "\u4ea7\u54c1\u578b\u53f7", "value": "MMTG113", "valueZh": "MMTG113", "valueEn": "MMTG113"}, {"labelEn": "Category", "labelZh": "\u7c7b\u522b", "valueEn": "Golf Set", "valueZh": "\u5957\u6746"}], "localizedPhotos": {"zh": [], "en": [{"src": "assets/images/managed-products/managed-mmtg113/77f09b3473288370924f5e3bef987d09cdb1dabe58e8a53fea0f35f795c91ad4.jpg", "alt": "MMTG113 Men\u2019s Premium Professional Golf Club Set (Full Set)"}, {"src": "assets/images/managed-products/managed-mmtg113/8fc3abc83747d04952d76251130701f20fc7e6231691c523f799e2503c78cd0e.jpg", "alt": "MMTG113 Men\u2019s Premium Professional Golf Club Set (Full Set)"}, {"src": "assets/images/managed-products/managed-mmtg113/cf427033d42e5d135e5f1bfba8987d94bf712594f7ea925e5d8eadcd36d8e0e4.jpg", "alt": "MMTG113 Men\u2019s Premium Professional Golf Club Set (Full Set)"}, {"src": "assets/images/managed-products/managed-mmtg113/5c392a8b8ac497c775c999c488b54cb39589fe8e2af328b91f36eecc522db80b.jpg", "alt": "MMTG113 Men\u2019s Premium Professional Golf Club Set (Full Set)"}, {"src": "assets/images/managed-products/managed-mmtg113/1b6cd2050f3b727e10042ab13c02678ab69133ef43fb22ffa6a9f49d5b4055b2.jpg", "alt": "MMTG113 Men\u2019s Premium Professional Golf Club Set (Full Set)"}, {"src": "assets/images/managed-products/managed-mmtg113/8da23e5344a3a1ed3d71bf099feed41c9783eed2e4c48bea465f0df548a36020.jpg", "alt": "MMTG113 Men\u2019s Premium Professional Golf Club Set (Full Set)"}]}, "relatedProducts": [], "specContent": null, "specOptions": [], "infoEn": "PGM Men\u2019s Premium Professional Golf Club Set \u2013 Featuring a High-COR Titanium Driver and Carbon-Shafted Clubs", "infoZh": "PGM\u9ad8\u5c14\u592b\u7403\u6746\u5168\u5957\u7537\u58eb\u9ad8\u7aef\u804c\u4e1a\u5957\u6746\u949b\u5408\u91d1\u9ad8\u53cd\u5f39\u4e00\u53f7\u6728\u78b3\u7d20\u6746", "specNoteEn": "Confirm the current configuration before ordering.", "specNoteZh": "\u4e0b\u5355\u524d\u8bf7\u786e\u8ba4\u5f53\u524d\u4f9b\u8d27\u914d\u7f6e\u3002", "highlights": [], "configuration": {"titleZh": "", "titleEn": "", "introZh": "", "introEn": "", "cards": [{"titleZh": "\u54c1\u724c\u6807\u8bc6", "titleEn": "Brand identity", "copyZh": "\u6c9f\u901a\u6240\u9009\u5957\u6746\u4ea7\u54c1\u7684 LOGO \u4f4d\u7f6e\u4e0e\u54c1\u724c\u5448\u73b0\u65b9\u5f0f\u3002", "copyEn": "Discuss logo placement and brand presentation for the selected golf set product."}, {"titleZh": "\u5957\u6746\u4e0e\u90e8\u4ef6\u914d\u7f6e", "titleEn": "Set & component configuration", "copyZh": "\u6839\u636e\u6240\u9009\u5957\u6746\u578b\u53f7\uff0c\u8bc4\u4f30\u9002\u7528\u9009\u9879\u5e76\u786e\u8ba4\u53ef\u63d0\u4f9b\u7684\u914d\u7f6e\u3002", "copyEn": "Review applicable options and confirm the available configuration against the selected golf set model."}, {"titleZh": "\u6746\u5934\u5957\u4e0e\u5305\u88c5", "titleEn": "Headcover & packaging", "copyZh": "\u6838\u5bf9\u6240\u9009\u578b\u53f7\u7684\u5305\u88c5\u3001\u4ea7\u54c1\u5448\u73b0\u53ca\u76f8\u5173\u914d\u4ef6\u9700\u6c42\u3002", "copyEn": "Review packaging, presentation and related accessory requirements for the selected model."}]}, "customizations": [], "related": []}, "managed-mmtg112": {"model": "MMTG112", "titleZh": "MMTG112 MEGA\u7537\u58eb\u9ad8\u5c14\u592b\u6df7\u5408\u6746\u94c1\u6746\u7ec4", "titleEn": "MMTG112 MEGA male golf club", "introZh": "\u9ad8\u5bb9\u9519\u8fdc\u8ddd\u79bb\u94c1\u6728\u6746\u7ec4", "introEn": "High-Forgiveness, Long-Distance Hybrid Club Set", "categoryId": "hybrid", "id": "managed-mmtg112", "images": [{"src": "assets/images/managed-products/managed-mmtg112/19d33fd64fd0bf8f864a9de9a1556614734a64e04b5f7dfe46fbe50fe3384d33.jpg", "alt": "MMTG112 MEGA male golf club"}, {"src": "assets/images/managed-products/managed-mmtg112/381b38d097b2cebfa0dc764bdb4688d4d60b8ae50ab3bbf4de200d53202735ea.jpg", "alt": "MMTG112 MEGA male golf club"}, {"src": "assets/images/managed-products/managed-mmtg112/98013f12af2e32ba16b1523b99c1b136721f7eca32bad685a1d01f8f3702c7e1.jpg", "alt": "MMTG112 MEGA male golf club"}, {"src": "assets/images/managed-products/managed-mmtg112/937d6b93aa03f8bd9db6e1806c03aa20bd316db1258c5a955466120ff22241f5.jpg", "alt": "MMTG112 MEGA male golf club"}, {"src": "assets/images/managed-products/managed-mmtg112/118669b328094f94b604cdb79d51f1e5fe8415acd8374ff805ac226b9b0f2106.jpg", "alt": "MMTG112 MEGA male golf club"}, {"src": "assets/images/managed-products/managed-mmtg112/12728c30f61decb18b126ad3f2504d16cd5dd7f23df4b762e2574c4547048873.jpg", "alt": "MMTG112 MEGA male golf club"}], "videos": [], "specs": [{"labelEn": "Model", "labelZh": "\u4ea7\u54c1\u578b\u53f7", "value": "MMTG112", "valueZh": "MMTG112", "valueEn": "MMTG112"}, {"labelEn": "Category", "labelZh": "\u7c7b\u522b", "valueEn": "Hybrids", "valueZh": "\u94c1\u6728\u6746"}], "localizedPhotos": {"zh": [], "en": [{"src": "assets/images/managed-products/managed-mmtg112/19d33fd64fd0bf8f864a9de9a1556614734a64e04b5f7dfe46fbe50fe3384d33.jpg", "alt": "MMTG112 MEGA male golf club"}, {"src": "assets/images/managed-products/managed-mmtg112/381b38d097b2cebfa0dc764bdb4688d4d60b8ae50ab3bbf4de200d53202735ea.jpg", "alt": "MMTG112 MEGA male golf club"}, {"src": "assets/images/managed-products/managed-mmtg112/98013f12af2e32ba16b1523b99c1b136721f7eca32bad685a1d01f8f3702c7e1.jpg", "alt": "MMTG112 MEGA male golf club"}, {"src": "assets/images/managed-products/managed-mmtg112/937d6b93aa03f8bd9db6e1806c03aa20bd316db1258c5a955466120ff22241f5.jpg", "alt": "MMTG112 MEGA male golf club"}, {"src": "assets/images/managed-products/managed-mmtg112/118669b328094f94b604cdb79d51f1e5fe8415acd8374ff805ac226b9b0f2106.jpg", "alt": "MMTG112 MEGA male golf club"}, {"src": "assets/images/managed-products/managed-mmtg112/12728c30f61decb18b126ad3f2504d16cd5dd7f23df4b762e2574c4547048873.jpg", "alt": "MMTG112 MEGA male golf club"}]}, "relatedProducts": [], "specContent": null, "specOptions": [], "infoEn": "High-Forgiveness, Long-Distance Hybrid Club Set", "infoZh": "\u9ad8\u5bb9\u9519\u8fdc\u8ddd\u79bb\u94c1\u6728\u6746\u7ec4", "specNoteEn": "Confirm the current configuration before ordering.", "specNoteZh": "\u4e0b\u5355\u524d\u8bf7\u786e\u8ba4\u5f53\u524d\u4f9b\u8d27\u914d\u7f6e\u3002", "highlights": [], "configuration": {"titleZh": "", "titleEn": "", "introZh": "", "introEn": "", "cards": [{"titleZh": "\u54c1\u724c\u6807\u8bc6", "titleEn": "Brand identity", "copyZh": "\u6c9f\u901a\u6240\u9009\u94c1\u6728\u6746\u4ea7\u54c1\u7684 LOGO \u4f4d\u7f6e\u4e0e\u54c1\u724c\u5448\u73b0\u65b9\u5f0f\u3002", "copyEn": "Discuss logo placement and brand presentation for the selected hybrids product."}, {"titleZh": "\u6746\u8eab\u4e0e\u63e1\u628a\u914d\u7f6e", "titleEn": "Shaft & grip configuration", "copyZh": "\u6839\u636e\u6240\u9009\u94c1\u6728\u6746\u578b\u53f7\uff0c\u8bc4\u4f30\u9002\u7528\u9009\u9879\u5e76\u786e\u8ba4\u53ef\u63d0\u4f9b\u7684\u914d\u7f6e\u3002", "copyEn": "Review applicable options and confirm the available configuration against the selected hybrids model."}, {"titleZh": "\u5305\u88c5\u65b9\u6848", "titleEn": "Packaging", "copyZh": "\u6838\u5bf9\u6240\u9009\u578b\u53f7\u7684\u5305\u88c5\u3001\u4ea7\u54c1\u5448\u73b0\u53ca\u76f8\u5173\u914d\u4ef6\u9700\u6c42\u3002", "copyEn": "Review packaging, presentation and related accessory requirements for the selected model."}]}, "customizations": [], "related": []}, "managed-mjrtig020": {"model": "MJRTIG020", "titleZh": "MJRTIG020 \u513f\u7ae5\u9ad8\u5c14\u592b\u7403\u6746\u513f\u7ae57\u53f7\u94c1", "titleEn": "MJRTIG020 Children's 7-iron golf club", "introZh": "\u4e0d\u9508\u94a27\u53f7\u94c1", "introEn": "Stainless Steel No. 7 Iron", "categoryId": "irons", "id": "managed-mjrtig020", "images": [{"src": "assets/images/managed-products/managed-mjrtig020/28367a67be04712a93562ef680e52405c8abdbd5f5bce15fc9bb1a585839e6fc.jpg", "alt": "MJRTIG020 Children's 7-iron golf club"}, {"src": "assets/images/managed-products/managed-mjrtig020/3a0c00cacacbcc8af07d1615bc1095660f1524993ecce65818501fc82d3add2b.jpg", "alt": "MJRTIG020 Children's 7-iron golf club"}, {"src": "assets/images/managed-products/managed-mjrtig020/f19a541787980035687b75bff011c0c8c575e3c96268abdba3a099d93523fc85.jpg", "alt": "MJRTIG020 Children's 7-iron golf club"}, {"src": "assets/images/managed-products/managed-mjrtig020/d5216949e096637a2551a64f21584bfad7e93a721b8c64ab47482e5b17196047.jpg", "alt": "MJRTIG020 Children's 7-iron golf club"}, {"src": "assets/images/managed-products/managed-mjrtig020/a07a6f8330cfa00c6accff393c13883ead14f0030aa2fab048aae9232729ad59.jpg", "alt": "MJRTIG020 Children's 7-iron golf club"}, {"src": "assets/images/managed-products/managed-mjrtig020/0a3776dd29b496c9b1ec1a6eec0ef39c18fc0361709703fec58f9290884a6be5.jpg", "alt": "MJRTIG020 Children's 7-iron golf club"}, {"src": "assets/images/managed-products/managed-mjrtig020/9f80e4cfd6ba6ed20acfabe178bf8f4ad6076e79702a5a2206bbae3a4fae223c.jpg", "alt": "MJRTIG020 Children's 7-iron golf club"}], "videos": [], "specs": [{"labelEn": "Model", "labelZh": "\u4ea7\u54c1\u578b\u53f7", "value": "MJRTIG020", "valueZh": "MJRTIG020", "valueEn": "MJRTIG020"}, {"labelEn": "Category", "labelZh": "\u7c7b\u522b", "valueEn": "Irons", "valueZh": "\u94c1\u6746"}], "localizedPhotos": {"zh": [], "en": [{"src": "assets/images/managed-products/managed-mjrtig020/28367a67be04712a93562ef680e52405c8abdbd5f5bce15fc9bb1a585839e6fc.jpg", "alt": "MJRTIG020 Children's 7-iron golf club"}, {"src": "assets/images/managed-products/managed-mjrtig020/3a0c00cacacbcc8af07d1615bc1095660f1524993ecce65818501fc82d3add2b.jpg", "alt": "MJRTIG020 Children's 7-iron golf club"}, {"src": "assets/images/managed-products/managed-mjrtig020/f19a541787980035687b75bff011c0c8c575e3c96268abdba3a099d93523fc85.jpg", "alt": "MJRTIG020 Children's 7-iron golf club"}, {"src": "assets/images/managed-products/managed-mjrtig020/d5216949e096637a2551a64f21584bfad7e93a721b8c64ab47482e5b17196047.jpg", "alt": "MJRTIG020 Children's 7-iron golf club"}, {"src": "assets/images/managed-products/managed-mjrtig020/a07a6f8330cfa00c6accff393c13883ead14f0030aa2fab048aae9232729ad59.jpg", "alt": "MJRTIG020 Children's 7-iron golf club"}, {"src": "assets/images/managed-products/managed-mjrtig020/0a3776dd29b496c9b1ec1a6eec0ef39c18fc0361709703fec58f9290884a6be5.jpg", "alt": "MJRTIG020 Children's 7-iron golf club"}, {"src": "assets/images/managed-products/managed-mjrtig020/9f80e4cfd6ba6ed20acfabe178bf8f4ad6076e79702a5a2206bbae3a4fae223c.jpg", "alt": "MJRTIG020 Children's 7-iron golf club"}]}, "relatedProducts": [], "specContent": null, "specOptions": [], "infoEn": "Stainless Steel No. 7 Iron", "infoZh": "\u4e0d\u9508\u94a27\u53f7\u94c1", "specNoteEn": "Confirm the current configuration before ordering.", "specNoteZh": "\u4e0b\u5355\u524d\u8bf7\u786e\u8ba4\u5f53\u524d\u4f9b\u8d27\u914d\u7f6e\u3002", "highlights": [], "configuration": {"titleZh": "", "titleEn": "", "introZh": "", "introEn": "", "cards": [{"titleZh": "\u54c1\u724c\u6807\u8bc6", "titleEn": "Brand identity", "copyZh": "\u6c9f\u901a\u6240\u9009\u94c1\u6746\u4ea7\u54c1\u7684 LOGO \u4f4d\u7f6e\u4e0e\u54c1\u724c\u5448\u73b0\u65b9\u5f0f\u3002", "copyEn": "Discuss logo placement and brand presentation for the selected irons product."}, {"titleZh": "\u5957\u6746\u4e0e\u90e8\u4ef6\u914d\u7f6e", "titleEn": "Set & component configuration", "copyZh": "\u6839\u636e\u6240\u9009\u94c1\u6746\u578b\u53f7\uff0c\u8bc4\u4f30\u9002\u7528\u9009\u9879\u5e76\u786e\u8ba4\u53ef\u63d0\u4f9b\u7684\u914d\u7f6e\u3002", "copyEn": "Review applicable options and confirm the available configuration against the selected irons model."}, {"titleZh": "\u5305\u88c5\u65b9\u6848", "titleEn": "Packaging", "copyZh": "\u6838\u5bf9\u6240\u9009\u578b\u53f7\u7684\u5305\u88c5\u3001\u4ea7\u54c1\u5448\u73b0\u53ca\u76f8\u5173\u914d\u4ef6\u9700\u6c42\u3002", "copyEn": "Review packaging, presentation and related accessory requirements for the selected model."}]}, "customizations": [], "related": []}, "managed-tig088": {"model": "TIG088", "titleZh": "TIG088 20TH\u953b\u9020\u8f6f\u94c1\u7537\u58eb7\u53f7\u94c1\u9ad8\u5c14\u592b\u7403\u6746", "titleEn": "TIG088 20TH Forged Soft Iron Men\u2019s 7-Iron Golf Club", "introZh": "\u8f6f\u94c1\u953b\u90207\u53f7\u94c1", "introEn": "Soft-iron forged 7-iron", "categoryId": "irons", "id": "managed-tig088", "images": [{"src": "assets/images/managed-products/managed-tig088/ced539408c45f5cfc2d45f880dd4a8bf3b117c2b76b8dad0cd2e16ed1a19749b.jpg", "alt": "TIG088 20TH Forged Soft Iron Men\u2019s 7-Iron Golf Club"}, {"src": "assets/images/managed-products/managed-tig088/c3cbf2f430ba3949c9bcf30af13caebaed1f0db3e02f3eb9636a6d52550fb570.jpg", "alt": "TIG088 20TH Forged Soft Iron Men\u2019s 7-Iron Golf Club"}, {"src": "assets/images/managed-products/managed-tig088/8f6fbc18768ea46b93dd78c4e095e601946d3c61259c96fa2729e22a4a2b1389.jpg", "alt": "TIG088 20TH Forged Soft Iron Men\u2019s 7-Iron Golf Club"}, {"src": "assets/images/managed-products/managed-tig088/99d48538e0bb40dba532d1aa8d7ce59f9fa5c9ebe155f19f6ae349792b5ff5ec.jpg", "alt": "TIG088 20TH Forged Soft Iron Men\u2019s 7-Iron Golf Club"}], "videos": [], "specs": [{"labelEn": "Model", "labelZh": "\u4ea7\u54c1\u578b\u53f7", "value": "TIG088", "valueZh": "TIG088", "valueEn": "TIG088"}, {"labelEn": "Category", "labelZh": "\u7c7b\u522b", "valueEn": "Irons", "valueZh": "\u94c1\u6746"}], "localizedPhotos": {"zh": [], "en": [{"src": "assets/images/managed-products/managed-tig088/ced539408c45f5cfc2d45f880dd4a8bf3b117c2b76b8dad0cd2e16ed1a19749b.jpg", "alt": "TIG088 20TH Forged Soft Iron Men\u2019s 7-Iron Golf Club"}, {"src": "assets/images/managed-products/managed-tig088/c3cbf2f430ba3949c9bcf30af13caebaed1f0db3e02f3eb9636a6d52550fb570.jpg", "alt": "TIG088 20TH Forged Soft Iron Men\u2019s 7-Iron Golf Club"}, {"src": "assets/images/managed-products/managed-tig088/8f6fbc18768ea46b93dd78c4e095e601946d3c61259c96fa2729e22a4a2b1389.jpg", "alt": "TIG088 20TH Forged Soft Iron Men\u2019s 7-Iron Golf Club"}, {"src": "assets/images/managed-products/managed-tig088/99d48538e0bb40dba532d1aa8d7ce59f9fa5c9ebe155f19f6ae349792b5ff5ec.jpg", "alt": "TIG088 20TH Forged Soft Iron Men\u2019s 7-Iron Golf Club"}]}, "relatedProducts": [], "specContent": null, "specOptions": [], "infoEn": "Soft-iron forged 7-iron", "infoZh": "\u8f6f\u94c1\u953b\u90207\u53f7\u94c1", "specNoteEn": "Confirm the current configuration before ordering.", "specNoteZh": "\u4e0b\u5355\u524d\u8bf7\u786e\u8ba4\u5f53\u524d\u4f9b\u8d27\u914d\u7f6e\u3002", "highlights": [], "configuration": {"titleZh": "", "titleEn": "", "introZh": "", "introEn": "", "cards": [{"titleZh": "\u54c1\u724c\u6807\u8bc6", "titleEn": "Brand identity", "copyZh": "\u6c9f\u901a\u6240\u9009\u94c1\u6746\u4ea7\u54c1\u7684 LOGO \u4f4d\u7f6e\u4e0e\u54c1\u724c\u5448\u73b0\u65b9\u5f0f\u3002", "copyEn": "Discuss logo placement and brand presentation for the selected irons product."}, {"titleZh": "\u5957\u6746\u4e0e\u90e8\u4ef6\u914d\u7f6e", "titleEn": "Set & component configuration", "copyZh": "\u6839\u636e\u6240\u9009\u94c1\u6746\u578b\u53f7\uff0c\u8bc4\u4f30\u9002\u7528\u9009\u9879\u5e76\u786e\u8ba4\u53ef\u63d0\u4f9b\u7684\u914d\u7f6e\u3002", "copyEn": "Review applicable options and confirm the available configuration against the selected irons model."}, {"titleZh": "\u5305\u88c5\u65b9\u6848", "titleEn": "Packaging", "copyZh": "\u6838\u5bf9\u6240\u9009\u578b\u53f7\u7684\u5305\u88c5\u3001\u4ea7\u54c1\u5448\u73b0\u53ca\u76f8\u5173\u914d\u4ef6\u9700\u6c42\u3002", "copyEn": "Review packaging, presentation and related accessory requirements for the selected model."}]}, "customizations": [], "related": []}, "managed-sg012": {"model": "SG012", "titleZh": "SG012 \u9ad8\u5c14\u592b\u7403\u6746\u6c99\u6746 52\u5ea656\u5ea6\u6316\u8d77\u6746/\u5207\u6746/S\u6746/\u6c99\u5751\u77ed\u94c1\u6746", "titleEn": "SG012 Golf Sand Wedge (52\u00b0/56\u00b0) \u2013 Wedge / Chipper / Sand Club / Short Iron for Bunker Play", "introZh": "\u6574\u652f431\u4e0d\u9508\u94a2\u94f8\u9020\uff0c\u6253\u51fb\u9762CNC\u53cc\u5411\u94e3\u9762\u82b1\u7eb9\u589e\u52a0\u5012\u65cb\u3002\u8d85\u4f4e\u7684\u91cd\u5fc3\u8bbe\u8ba1\uff0c\u51fb\u7403\u65f6\u66f4\u6613\u8d77\u7403\u3002", "introEn": "Cast from 431 stainless steel, the striking face features a CNC-milled, bi-directional pattern designed to increase backspin. An ultra-low center of gravity makes it easier to get the ball airborne at impact.", "categoryId": "wedges", "id": "managed-sg012", "images": [{"src": "assets/images/managed-products/managed-sg012/0f4b54f3696ae88594e83ecdc273b13a75105026a0ecfc747525316a50af3a1a.jpg", "alt": "SG012 Golf Sand Wedge (52\u00b0/56\u00b0) \u2013 Wedge / Chipper / Sand Club / Short Iron for Bunker Play"}, {"src": "assets/images/managed-products/managed-sg012/c2e0efe230547252af3bbe4af2ba0f13745cf249e5b8e126a726c4b1728c1de7.jpg", "alt": "SG012 Golf Sand Wedge (52\u00b0/56\u00b0) \u2013 Wedge / Chipper / Sand Club / Short Iron for Bunker Play"}, {"src": "assets/images/managed-products/managed-sg012/7662f2705f17942e31ebcd02448bc19df7e4070515e5d9e2268b4cb46100d0cd.jpg", "alt": "SG012 Golf Sand Wedge (52\u00b0/56\u00b0) \u2013 Wedge / Chipper / Sand Club / Short Iron for Bunker Play"}, {"src": "assets/images/managed-products/managed-sg012/fffa8b1852e52013e2d631138e4a59f2ad6f7334b0c9fae91d2ccb80b49f4e62.jpg", "alt": "SG012 Golf Sand Wedge (52\u00b0/56\u00b0) \u2013 Wedge / Chipper / Sand Club / Short Iron for Bunker Play"}, {"src": "assets/images/managed-products/managed-sg012/63f124431de7b371ccdb464f64d446c5a0431f38ef8d542aa4180d594a82c57a.jpg", "alt": "SG012 Golf Sand Wedge (52\u00b0/56\u00b0) \u2013 Wedge / Chipper / Sand Club / Short Iron for Bunker Play"}, {"src": "assets/images/managed-products/managed-sg012/331b59e6c7d34715691bfa6555eed429e6d446de0065b95385d888c347a227b1.jpg", "alt": "SG012 Golf Sand Wedge (52\u00b0/56\u00b0) \u2013 Wedge / Chipper / Sand Club / Short Iron for Bunker Play"}, {"src": "assets/images/managed-products/managed-sg012/d176d6a17cccda19db22692c64347fc128be51d8983c384130810dff41dc221b.jpg", "alt": "SG012 Golf Sand Wedge (52\u00b0/56\u00b0) \u2013 Wedge / Chipper / Sand Club / Short Iron for Bunker Play"}], "videos": [{"src": "https://caiyuanbao.alicdn.com/2da476065ce29979/7ee245ae85ead6f3/20240905_cbee78ec46655220_480431115006_164821780410871_published_mp4_264_hd_taobao.mp4?auth_key=1797323011-0-0-f46de7d0fffb404eeaa73ac04f1266a4&biz=community-a7e6cd6c6cada1e5&t=213e050917973203119371070e0f88&t=213e050917973203119371070e0f88&b=community&p=cloudvideo_http_cbu_jihuohui"}], "specs": [{"labelEn": "Model", "labelZh": "\u4ea7\u54c1\u578b\u53f7", "value": "SG012", "valueZh": "SG012", "valueEn": "SG012"}, {"labelEn": "Category", "labelZh": "\u7c7b\u522b", "valueEn": "Wedges", "valueZh": "\u6316\u8d77\u6746"}], "localizedPhotos": {"zh": [], "en": [{"src": "assets/images/managed-products/managed-sg012/0f4b54f3696ae88594e83ecdc273b13a75105026a0ecfc747525316a50af3a1a.jpg", "alt": "SG012 Golf Sand Wedge (52\u00b0/56\u00b0) \u2013 Wedge / Chipper / Sand Club / Short Iron for Bunker Play"}, {"src": "assets/images/managed-products/managed-sg012/c2e0efe230547252af3bbe4af2ba0f13745cf249e5b8e126a726c4b1728c1de7.jpg", "alt": "SG012 Golf Sand Wedge (52\u00b0/56\u00b0) \u2013 Wedge / Chipper / Sand Club / Short Iron for Bunker Play"}, {"src": "assets/images/managed-products/managed-sg012/7662f2705f17942e31ebcd02448bc19df7e4070515e5d9e2268b4cb46100d0cd.jpg", "alt": "SG012 Golf Sand Wedge (52\u00b0/56\u00b0) \u2013 Wedge / Chipper / Sand Club / Short Iron for Bunker Play"}, {"src": "assets/images/managed-products/managed-sg012/fffa8b1852e52013e2d631138e4a59f2ad6f7334b0c9fae91d2ccb80b49f4e62.jpg", "alt": "SG012 Golf Sand Wedge (52\u00b0/56\u00b0) \u2013 Wedge / Chipper / Sand Club / Short Iron for Bunker Play"}, {"src": "assets/images/managed-products/managed-sg012/63f124431de7b371ccdb464f64d446c5a0431f38ef8d542aa4180d594a82c57a.jpg", "alt": "SG012 Golf Sand Wedge (52\u00b0/56\u00b0) \u2013 Wedge / Chipper / Sand Club / Short Iron for Bunker Play"}, {"src": "assets/images/managed-products/managed-sg012/331b59e6c7d34715691bfa6555eed429e6d446de0065b95385d888c347a227b1.jpg", "alt": "SG012 Golf Sand Wedge (52\u00b0/56\u00b0) \u2013 Wedge / Chipper / Sand Club / Short Iron for Bunker Play"}, {"src": "assets/images/managed-products/managed-sg012/d176d6a17cccda19db22692c64347fc128be51d8983c384130810dff41dc221b.jpg", "alt": "SG012 Golf Sand Wedge (52\u00b0/56\u00b0) \u2013 Wedge / Chipper / Sand Club / Short Iron for Bunker Play"}]}, "relatedProducts": [], "specContent": null, "specOptions": [], "infoEn": "Cast from 431 stainless steel, the striking face features a CNC-milled, bi-directional pattern designed to increase backspin. An ultra-low center of gravity makes it easier to get the ball airborne at impact.", "infoZh": "\u6574\u652f431\u4e0d\u9508\u94a2\u94f8\u9020\uff0c\u6253\u51fb\u9762CNC\u53cc\u5411\u94e3\u9762\u82b1\u7eb9\u589e\u52a0\u5012\u65cb\u3002\u8d85\u4f4e\u7684\u91cd\u5fc3\u8bbe\u8ba1\uff0c\u51fb\u7403\u65f6\u66f4\u6613\u8d77\u7403\u3002", "specNoteEn": "Confirm the current configuration before ordering.", "specNoteZh": "\u4e0b\u5355\u524d\u8bf7\u786e\u8ba4\u5f53\u524d\u4f9b\u8d27\u914d\u7f6e\u3002", "highlights": [], "configuration": {"titleZh": "", "titleEn": "", "introZh": "", "introEn": "", "cards": [{"titleZh": "\u54c1\u724c\u6807\u8bc6", "titleEn": "Brand identity", "copyZh": "\u6c9f\u901a\u6240\u9009\u6316\u8d77\u6746\u4ea7\u54c1\u7684 LOGO \u4f4d\u7f6e\u4e0e\u54c1\u724c\u5448\u73b0\u65b9\u5f0f\u3002", "copyEn": "Discuss logo placement and brand presentation for the selected wedges product."}, {"titleZh": "\u6746\u5934\u8868\u9762\u5904\u7406\u4e0e\u914d\u7f6e", "titleEn": "Head finish & configuration", "copyZh": "\u6839\u636e\u6240\u9009\u6316\u8d77\u6746\u578b\u53f7\uff0c\u8bc4\u4f30\u9002\u7528\u9009\u9879\u5e76\u786e\u8ba4\u53ef\u63d0\u4f9b\u7684\u914d\u7f6e\u3002", "copyEn": "Review applicable options and confirm the available configuration against the selected wedges model."}, {"titleZh": "\u5305\u88c5\u65b9\u6848", "titleEn": "Packaging", "copyZh": "\u6838\u5bf9\u6240\u9009\u578b\u53f7\u7684\u5305\u88c5\u3001\u4ea7\u54c1\u5448\u73b0\u53ca\u76f8\u5173\u914d\u4ef6\u9700\u6c42\u3002", "copyEn": "Review packaging, presentation and related accessory requirements for the selected model."}]}, "customizations": [], "related": []}, "managed-mtug113": {"model": "MTUG113", "titleZh": "MTUG113\u4e09\u7ebf\u7784\u51c6\u9ad8\u5c14\u592b\u63a8\u6746", "titleEn": "MTUG113 Three-Line Alignment Golf Putter", "introZh": "PGM \u9ad8\u5c14\u592b\u7403\u6746\u4e09\u7ebf\u7784\u51c6\u63a8\u6746\u7537\u5973\u5355\u652fgolf\u7a33\u5b9a\u4f4e\u91cd\u5fc3\u9ad8\u5bb9\u9519\u7cbe\u51c6\u7ebf", "introEn": "PGM Golf Putter \u2013 Single Club for Men and Women, Featuring a Three-Line Alignment System, Stable Low Center of Gravity, High Forgiveness, and Precision Aiming Lines", "categoryId": "putter", "id": "managed-mtug113", "images": [{"src": "assets/images/managed-products/managed-mtug113/0f5c232dae53550cc6a7636a649a20f4cf7682ced56fc7ff9646c3fabbbb8c05.jpg", "alt": "MTUG113 Three-Line Alignment Golf Putter"}, {"src": "assets/images/managed-products/managed-mtug113/a6375e04f517553f7593f03980325df7c50c60d649e2109e70c23b4cec44e972.jpg", "alt": "MTUG113 Three-Line Alignment Golf Putter"}, {"src": "assets/images/managed-products/managed-mtug113/33f3bb31011653a82ee0fb9c912a47707e995d6cf60614d582861360b23246fd.jpg", "alt": "MTUG113 Three-Line Alignment Golf Putter"}, {"src": "assets/images/managed-products/managed-mtug113/62e88cf9c43291c89c479011e1a658f473fcde9959970994b67a0762dea1a305.jpg", "alt": "MTUG113 Three-Line Alignment Golf Putter"}, {"src": "assets/images/managed-products/managed-mtug113/2d4b0b1c6662630f4ec7f5d1b3378cf01264e9701ba6a96d9ad37c52e4913a16.jpg", "alt": "MTUG113 Three-Line Alignment Golf Putter"}, {"src": "assets/images/managed-products/managed-mtug113/1d440524b5925dd06fbe4c444908f2f1c132964688ff00b7900675c2147ca501.jpg", "alt": "MTUG113 Three-Line Alignment Golf Putter"}, {"src": "assets/images/managed-products/managed-mtug113/2b4bfe7876629d45cdf005d255228b6b29a6236981150d1ac719f959d6174d9d.jpg", "alt": "MTUG113 Three-Line Alignment Golf Putter"}], "videos": [], "specs": [{"labelEn": "Model", "labelZh": "\u4ea7\u54c1\u578b\u53f7", "value": "MTUG113", "valueZh": "MTUG113", "valueEn": "MTUG113"}, {"labelEn": "Category", "labelZh": "\u7c7b\u522b", "valueEn": "Putters", "valueZh": "\u63a8\u6746"}], "localizedPhotos": {"zh": [], "en": [{"src": "assets/images/managed-products/managed-mtug113/0f5c232dae53550cc6a7636a649a20f4cf7682ced56fc7ff9646c3fabbbb8c05.jpg", "alt": "MTUG113 Three-Line Alignment Golf Putter"}, {"src": "assets/images/managed-products/managed-mtug113/a6375e04f517553f7593f03980325df7c50c60d649e2109e70c23b4cec44e972.jpg", "alt": "MTUG113 Three-Line Alignment Golf Putter"}, {"src": "assets/images/managed-products/managed-mtug113/33f3bb31011653a82ee0fb9c912a47707e995d6cf60614d582861360b23246fd.jpg", "alt": "MTUG113 Three-Line Alignment Golf Putter"}, {"src": "assets/images/managed-products/managed-mtug113/62e88cf9c43291c89c479011e1a658f473fcde9959970994b67a0762dea1a305.jpg", "alt": "MTUG113 Three-Line Alignment Golf Putter"}, {"src": "assets/images/managed-products/managed-mtug113/2d4b0b1c6662630f4ec7f5d1b3378cf01264e9701ba6a96d9ad37c52e4913a16.jpg", "alt": "MTUG113 Three-Line Alignment Golf Putter"}, {"src": "assets/images/managed-products/managed-mtug113/1d440524b5925dd06fbe4c444908f2f1c132964688ff00b7900675c2147ca501.jpg", "alt": "MTUG113 Three-Line Alignment Golf Putter"}, {"src": "assets/images/managed-products/managed-mtug113/2b4bfe7876629d45cdf005d255228b6b29a6236981150d1ac719f959d6174d9d.jpg", "alt": "MTUG113 Three-Line Alignment Golf Putter"}]}, "relatedProducts": [], "specContent": null, "specOptions": [], "infoEn": "PGM Golf Putter \u2013 Single Club for Men and Women, Featuring a Three-Line Alignment System, Stable Low Center of Gravity, High Forgiveness, and Precision Aiming Lines", "infoZh": "PGM \u9ad8\u5c14\u592b\u7403\u6746\u4e09\u7ebf\u7784\u51c6\u63a8\u6746\u7537\u5973\u5355\u652fgolf\u7a33\u5b9a\u4f4e\u91cd\u5fc3\u9ad8\u5bb9\u9519\u7cbe\u51c6\u7ebf", "specNoteEn": "Confirm the current configuration before ordering.", "specNoteZh": "\u4e0b\u5355\u524d\u8bf7\u786e\u8ba4\u5f53\u524d\u4f9b\u8d27\u914d\u7f6e\u3002", "highlights": [], "configuration": {"titleZh": "", "titleEn": "", "introZh": "", "introEn": "", "cards": [{"titleZh": "\u54c1\u724c\u6807\u8bc6", "titleEn": "Brand identity", "copyZh": "\u6c9f\u901a\u6240\u9009\u63a8\u6746\u4ea7\u54c1\u7684 LOGO \u4f4d\u7f6e\u4e0e\u54c1\u724c\u5448\u73b0\u65b9\u5f0f\u3002", "copyEn": "Discuss logo placement and brand presentation for the selected putters product."}, {"titleZh": "\u6746\u8eab\u4e0e\u63e1\u628a\u914d\u7f6e", "titleEn": "Shaft & grip configuration", "copyZh": "\u6839\u636e\u6240\u9009\u63a8\u6746\u578b\u53f7\uff0c\u8bc4\u4f30\u9002\u7528\u9009\u9879\u5e76\u786e\u8ba4\u53ef\u63d0\u4f9b\u7684\u914d\u7f6e\u3002", "copyEn": "Review applicable options and confirm the available configuration against the selected putters model."}, {"titleZh": "\u6746\u5934\u5957\u4e0e\u5305\u88c5", "titleEn": "Headcover & packaging", "copyZh": "\u6838\u5bf9\u6240\u9009\u578b\u53f7\u7684\u5305\u88c5\u3001\u4ea7\u54c1\u5448\u73b0\u53ca\u76f8\u5173\u914d\u4ef6\u9700\u6c42\u3002", "copyEn": "Review packaging, presentation and related accessory requirements for the selected model."}]}, "customizations": [], "related": ["wedges", "irons", "driver"]}, "managed-mjrtug020": {"model": "MJRTUG020", "titleZh": "MJRTUG020 \u513f\u7ae5\u9ad8\u5c14\u592b\u63a8\u6746", "titleEn": "MJRTUG020 Children\u2019s Golf Putter", "introZh": "PGM\u513f\u7ae5\u9ad8\u5c14\u592b\u7403\u6746\u7537\u7ae5\u5973\u7ae5\u63a8\u6746\u521d\u5b66\u9752\u5c11\u5e74golf\u7ec3\u4e60\u9ad8\u5c14\u592b\u5165\u95e8", "introEn": "PGM Children\u2019s Golf Putter \u2013 Beginner-Friendly Golf Club for Boys and Girls, Ideal for Youth Practice and Getting Started in Golf", "categoryId": "putter", "id": "managed-mjrtug020", "images": [{"src": "assets/images/managed-products/managed-mjrtug020/27e55f71f0d2943ebc0483002624ed21a073e724e4a974dfbf7202678a5e4c50.jpg", "alt": "MJRTUG020 Children\u2019s Golf Putter"}, {"src": "assets/images/managed-products/managed-mjrtug020/d51e1c118fcb333f095586ea2d110d12452b060e5d82496bcc8baefe206eae8a.jpg", "alt": "MJRTUG020 Children\u2019s Golf Putter"}, {"src": "assets/images/managed-products/managed-mjrtug020/2b485e907e2ee7cbcf7dbdb0d84628af1fba26a79e53459df91da2c57bfdef2b.jpg", "alt": "MJRTUG020 Children\u2019s Golf Putter"}, {"src": "assets/images/managed-products/managed-mjrtug020/d470b9bfaaf1132acc11ba0d9a42fd570c2793fbd13ccd80b67ffa7f6a4c4a2b.jpg", "alt": "MJRTUG020 Children\u2019s Golf Putter"}, {"src": "assets/images/managed-products/managed-mjrtug020/88a71014b5d1fd97d7de3e9baa0e3c58d20c3aa132bf02c767ad1ab1a88db97b.jpg", "alt": "MJRTUG020 Children\u2019s Golf Putter"}, {"src": "assets/images/managed-products/managed-mjrtug020/2091e2d777887d70bfe6eea97146cae0bc0f0f0e23ac21c936e25672f032e180.jpg", "alt": "MJRTUG020 Children\u2019s Golf Putter"}, {"src": "assets/images/managed-products/managed-mjrtug020/cb3fcebcb21868af006d72d4b58de205b29463bde1f1a5c4cc8255bb4b4154c6.jpg", "alt": "MJRTUG020 Children\u2019s Golf Putter"}], "videos": [], "specs": [{"labelEn": "Model", "labelZh": "\u4ea7\u54c1\u578b\u53f7", "value": "MJRTUG020", "valueZh": "MJRTUG020", "valueEn": "MJRTUG020"}, {"labelEn": "Category", "labelZh": "\u7c7b\u522b", "valueEn": "Putters", "valueZh": "\u63a8\u6746"}], "localizedPhotos": {"zh": [], "en": [{"src": "assets/images/managed-products/managed-mjrtug020/27e55f71f0d2943ebc0483002624ed21a073e724e4a974dfbf7202678a5e4c50.jpg", "alt": "MJRTUG020 Children\u2019s Golf Putter"}, {"src": "assets/images/managed-products/managed-mjrtug020/d51e1c118fcb333f095586ea2d110d12452b060e5d82496bcc8baefe206eae8a.jpg", "alt": "MJRTUG020 Children\u2019s Golf Putter"}, {"src": "assets/images/managed-products/managed-mjrtug020/2b485e907e2ee7cbcf7dbdb0d84628af1fba26a79e53459df91da2c57bfdef2b.jpg", "alt": "MJRTUG020 Children\u2019s Golf Putter"}, {"src": "assets/images/managed-products/managed-mjrtug020/d470b9bfaaf1132acc11ba0d9a42fd570c2793fbd13ccd80b67ffa7f6a4c4a2b.jpg", "alt": "MJRTUG020 Children\u2019s Golf Putter"}, {"src": "assets/images/managed-products/managed-mjrtug020/88a71014b5d1fd97d7de3e9baa0e3c58d20c3aa132bf02c767ad1ab1a88db97b.jpg", "alt": "MJRTUG020 Children\u2019s Golf Putter"}, {"src": "assets/images/managed-products/managed-mjrtug020/2091e2d777887d70bfe6eea97146cae0bc0f0f0e23ac21c936e25672f032e180.jpg", "alt": "MJRTUG020 Children\u2019s Golf Putter"}, {"src": "assets/images/managed-products/managed-mjrtug020/cb3fcebcb21868af006d72d4b58de205b29463bde1f1a5c4cc8255bb4b4154c6.jpg", "alt": "MJRTUG020 Children\u2019s Golf Putter"}]}, "relatedProducts": [], "specContent": null, "specOptions": [], "infoEn": "PGM Children\u2019s Golf Putter \u2013 Beginner-Friendly Golf Club for Boys and Girls, Ideal for Youth Practice and Getting Started in Golf", "infoZh": "PGM\u513f\u7ae5\u9ad8\u5c14\u592b\u7403\u6746\u7537\u7ae5\u5973\u7ae5\u63a8\u6746\u521d\u5b66\u9752\u5c11\u5e74golf\u7ec3\u4e60\u9ad8\u5c14\u592b\u5165\u95e8", "specNoteEn": "Confirm the current configuration before ordering.", "specNoteZh": "\u4e0b\u5355\u524d\u8bf7\u786e\u8ba4\u5f53\u524d\u4f9b\u8d27\u914d\u7f6e\u3002", "highlights": [], "configuration": {"titleZh": "", "titleEn": "", "introZh": "", "introEn": "", "cards": [{"titleZh": "\u54c1\u724c\u6807\u8bc6", "titleEn": "Brand identity", "copyZh": "\u6c9f\u901a\u6240\u9009\u63a8\u6746\u4ea7\u54c1\u7684 LOGO \u4f4d\u7f6e\u4e0e\u54c1\u724c\u5448\u73b0\u65b9\u5f0f\u3002", "copyEn": "Discuss logo placement and brand presentation for the selected putters product."}, {"titleZh": "\u6746\u8eab\u4e0e\u63e1\u628a\u914d\u7f6e", "titleEn": "Shaft & grip configuration", "copyZh": "\u6839\u636e\u6240\u9009\u63a8\u6746\u578b\u53f7\uff0c\u8bc4\u4f30\u9002\u7528\u9009\u9879\u5e76\u786e\u8ba4\u53ef\u63d0\u4f9b\u7684\u914d\u7f6e\u3002", "copyEn": "Review applicable options and confirm the available configuration against the selected putters model."}, {"titleZh": "\u6746\u5934\u5957\u4e0e\u5305\u88c5", "titleEn": "Headcover & packaging", "copyZh": "\u6838\u5bf9\u6240\u9009\u578b\u53f7\u7684\u5305\u88c5\u3001\u4ea7\u54c1\u5448\u73b0\u53ca\u76f8\u5173\u914d\u4ef6\u9700\u6c42\u3002", "copyEn": "Review packaging, presentation and related accessory requirements for the selected model."}]}, "customizations": [], "related": ["wedges", "irons", "driver"]}, "managed-tug062": {"model": "TUG062", "titleZh": "TUG062\u4e0d\u9508\u94a2\u94f8\u9020\u9ad8\u5c14\u592b\u7403\u6746\u63a8\u6746", "titleEn": "TUG062 Investment-Cast Stainless Steel Golf Putter", "introZh": "PGM\u7537\u58eb\u4e0d\u9508\u94a2\u94f8\u9020\u4f4e\u91cd\u5fc3\u5e26\u7784\u51c6\u7ebf\u9ad8\u5c14\u592b\u7403\u6746\u63a8\u6746", "introEn": "PGM Men\u2019s Stainless Steel Cast Golf Putter with Low Center of Gravity and Alignment Line", "categoryId": "putter", "id": "managed-tug062", "images": [{"src": "assets/images/managed-products/managed-tug062/52cd5e17774499932a3de708d980ba3bc040ffbf90c7ad80ef258d17291de84f.jpg", "alt": "TUG062 Investment-Cast Stainless Steel Golf Putter"}, {"src": "assets/images/managed-products/managed-tug062/dfd0484a792ced02e320d5815238b4ecebbb22f634807580597a9ad4dd431f39.jpg", "alt": "TUG062 Investment-Cast Stainless Steel Golf Putter"}, {"src": "assets/images/managed-products/managed-tug062/5c6cda14b2c296902d1c6abf5ee50414767f4cc897fe595eff080557737956a0.jpg", "alt": "TUG062 Investment-Cast Stainless Steel Golf Putter"}, {"src": "assets/images/managed-products/managed-tug062/2993fd73e8fcb522ff2ccb60d0a9d5b81f67136f79673af45db392fc78b1eac6.jpg", "alt": "TUG062 Investment-Cast Stainless Steel Golf Putter"}], "videos": [{"src": "https://caiyuanbao.alicdn.com/avpl/community/copy/0191-b6035f35-a1b6cfd3-917e259a-43e3/20240820_fc9e917d7c777af6_477920595268_157556193433546_published_mp4_264_hd_taobao.mp4?auth_key=1797322159-0-0-817ee2f06ddfac454e551ea6f01a828c&biz=community-0142c145887b02cd&t=2150462217973194590451836e0df5&t=2150462217973194590451836e0df5&b=community&p=cloudvideo_http_cbu_jihuohui"}], "specs": [{"labelEn": "Model", "labelZh": "\u4ea7\u54c1\u578b\u53f7", "value": "TUG062", "valueZh": "TUG062", "valueEn": "TUG062"}, {"labelEn": "Category", "labelZh": "\u7c7b\u522b", "valueEn": "Putters", "valueZh": "\u63a8\u6746"}], "localizedPhotos": {"zh": [], "en": [{"src": "assets/images/managed-products/managed-tug062/52cd5e17774499932a3de708d980ba3bc040ffbf90c7ad80ef258d17291de84f.jpg", "alt": "TUG062 Investment-Cast Stainless Steel Golf Putter"}, {"src": "assets/images/managed-products/managed-tug062/dfd0484a792ced02e320d5815238b4ecebbb22f634807580597a9ad4dd431f39.jpg", "alt": "TUG062 Investment-Cast Stainless Steel Golf Putter"}, {"src": "assets/images/managed-products/managed-tug062/5c6cda14b2c296902d1c6abf5ee50414767f4cc897fe595eff080557737956a0.jpg", "alt": "TUG062 Investment-Cast Stainless Steel Golf Putter"}, {"src": "assets/images/managed-products/managed-tug062/2993fd73e8fcb522ff2ccb60d0a9d5b81f67136f79673af45db392fc78b1eac6.jpg", "alt": "TUG062 Investment-Cast Stainless Steel Golf Putter"}]}, "relatedProducts": [], "specContent": null, "specOptions": [], "infoEn": "PGM Men\u2019s Stainless Steel Cast Golf Putter with Low Center of Gravity and Alignment Line", "infoZh": "PGM\u7537\u58eb\u4e0d\u9508\u94a2\u94f8\u9020\u4f4e\u91cd\u5fc3\u5e26\u7784\u51c6\u7ebf\u9ad8\u5c14\u592b\u7403\u6746\u63a8\u6746", "specNoteEn": "Confirm the current configuration before ordering.", "specNoteZh": "\u4e0b\u5355\u524d\u8bf7\u786e\u8ba4\u5f53\u524d\u4f9b\u8d27\u914d\u7f6e\u3002", "highlights": [], "configuration": {"titleZh": "", "titleEn": "", "introZh": "", "introEn": "", "cards": [{"titleZh": "\u54c1\u724c\u6807\u8bc6", "titleEn": "Brand identity", "copyZh": "\u6c9f\u901a\u6240\u9009\u63a8\u6746\u4ea7\u54c1\u7684 LOGO \u4f4d\u7f6e\u4e0e\u54c1\u724c\u5448\u73b0\u65b9\u5f0f\u3002", "copyEn": "Discuss logo placement and brand presentation for the selected putters product."}, {"titleZh": "\u6746\u8eab\u4e0e\u63e1\u628a\u914d\u7f6e", "titleEn": "Shaft & grip configuration", "copyZh": "\u6839\u636e\u6240\u9009\u63a8\u6746\u578b\u53f7\uff0c\u8bc4\u4f30\u9002\u7528\u9009\u9879\u5e76\u786e\u8ba4\u53ef\u63d0\u4f9b\u7684\u914d\u7f6e\u3002", "copyEn": "Review applicable options and confirm the available configuration against the selected putters model."}, {"titleZh": "\u6746\u5934\u5957\u4e0e\u5305\u88c5", "titleEn": "Headcover & packaging", "copyZh": "\u6838\u5bf9\u6240\u9009\u578b\u53f7\u7684\u5305\u88c5\u3001\u4ea7\u54c1\u5448\u73b0\u53ca\u76f8\u5173\u914d\u4ef6\u9700\u6c42\u3002", "copyEn": "Review packaging, presentation and related accessory requirements for the selected model."}]}, "customizations": [], "related": ["wedges", "irons", "driver"]}});
  for (const key of Object.keys(CATEGORIES)) delete CATEGORIES[key];
  Object.assign(CATEGORIES, {"golf-set": {"id": "golf-set", "categoryEn": "Golf Set", "categoryZh": "\u5957\u6746", "image": "assets/images/managed-products/range-golf-set/be02a0e504d57efd10ebc47b0cd27d7d8fd5f9ab238e72ce68f93d2862046810.jpg", "showOnSite": false, "removedFromCatalog": true}, "driver": {"id": "driver", "categoryEn": "Driver", "categoryZh": "\u4e00\u53f7\u6728", "titleEn": "PGM Driver Range", "titleZh": "PGM \u4e00\u53f7\u6728\u7cfb\u5217", "image": "assets/images/category-driver.webp", "images": [{"src": "assets/images/category-driver.webp", "alt": "PGM Driver Range"}], "localizedPhotos": {"zh": [], "en": [{"src": "assets/images/category-driver.webp", "alt": "PGM Driver Range"}]}, "relatedProducts": [], "introEn": "Explore the PGM driver range. Model-level construction, shaft and setup details are confirmed against each selected model.", "introZh": "\u4e86\u89e3 PGM \u4e00\u53f7\u6728\u7cfb\u5217\u3002\u6746\u5934\u7ed3\u6784\u3001\u6746\u8eab\u4e0e\u5177\u4f53\u914d\u7f6e\u5747\u6839\u636e\u6240\u9009\u578b\u53f7\u786e\u8ba4\u3002", "infoEn": "This range page provides a starting point for driver enquiries. Select a specific model to review its confirmed product information and specifications.", "infoZh": "\u672c\u7cfb\u5217\u9875\u9762\u7528\u4e8e\u5f00\u542f\u4e00\u53f7\u6728\u4ea7\u54c1\u54a8\u8be2\u3002\u9009\u62e9\u5177\u4f53\u578b\u53f7\u540e\uff0c\u53ef\u8fdb\u4e00\u6b65\u67e5\u770b\u8be5\u578b\u53f7\u5df2\u786e\u8ba4\u7684\u4ea7\u54c1\u4fe1\u606f\u4e0e\u6280\u672f\u53c2\u6570\u3002", "fields": ["Loft", "Head construction", "Face design / material", "Shaft material", "Flex", "Club length", "Head weight", "Grip"], "specs": null, "specContent": null, "specOptions": [], "configuration": {"titleZh": "\u6c9f\u901a\u8fd9\u6b3e\u4ea7\u54c1\u7684\n\u914d\u7f6e\u9700\u6c42\u3002", "titleEn": "Discuss how to configure\nthis product.", "introZh": "\u4ee5\u4e0b\u662f\u5f53\u524d\u578b\u53f7\u6216\u7cfb\u5217\u7684\u914d\u7f6e\u6c9f\u901a\u65b9\u5411\uff0c\u5b9e\u9645\u9009\u9879\u9700\u5728\u6c9f\u901a\u540e\u786e\u8ba4\u3002", "introEn": "Use these points to discuss the selected model or range. Available options are confirmed for each enquiry.", "cards": [{"titleZh": "\u54c1\u724c\u6807\u8bc6", "titleEn": "Brand identity", "copyZh": "\u6c9f\u901a\u6240\u9009\u4e00\u53f7\u6728\u4ea7\u54c1\u7684 LOGO \u4f4d\u7f6e\u4e0e\u54c1\u724c\u5448\u73b0\u65b9\u5f0f\u3002", "copyEn": "Discuss logo placement and brand presentation for the selected driver product."}, {"titleZh": "\u6746\u5934\u4e0e\u6746\u8eab\u914d\u7f6e", "titleEn": "Head & shaft configuration", "copyZh": "\u6839\u636e\u6240\u9009\u4e00\u53f7\u6728\u578b\u53f7\uff0c\u8bc4\u4f30\u9002\u7528\u9009\u9879\u5e76\u786e\u8ba4\u53ef\u63d0\u4f9b\u7684\u914d\u7f6e\u3002", "copyEn": "Review applicable options and confirm the available configuration against the selected driver model."}, {"titleZh": "\u5305\u88c5\u65b9\u6848", "titleEn": "Packaging", "copyZh": "\u6838\u5bf9\u6240\u9009\u578b\u53f7\u7684\u5305\u88c5\u3001\u4ea7\u54c1\u5448\u73b0\u53ca\u76f8\u5173\u914d\u4ef6\u9700\u6c42\u3002", "copyEn": "Review packaging, presentation and related accessory requirements for the selected model."}]}, "customizations": ["Brand identity", "Head & shaft configuration", "Packaging"], "related": ["fairway", "hybrid", "irons"], "videos": []}, "fairway": {"id": "fairway", "categoryEn": "Fairway Woods", "categoryZh": "\u7403\u9053\u6728", "image": "assets/images/category-fairway.webp", "showOnSite": false}, "hybrid": {"id": "hybrid", "categoryEn": "Hybrids", "categoryZh": "\u94c1\u6728\u6746", "image": "assets/images/category-hybrid.webp", "showOnSite": false}, "irons": {"id": "irons", "categoryEn": "Irons", "categoryZh": "\u94c1\u6746", "image": "assets/images/category-irons.webp", "showOnSite": false}, "wedges": {"id": "wedges", "categoryEn": "Wedges", "categoryZh": "\u6316\u8d77\u6746", "image": "assets/images/category-wedges.webp", "showOnSite": false}, "putter": {"id": "putter", "categoryEn": "Putters", "categoryZh": "\u63a8\u6746", "titleEn": "PGM Putter Range", "titleZh": "PGM \u63a8\u6746\u7cfb\u5217", "image": "assets/images/category-putter.webp", "images": [{"src": "assets/images/category-putter.webp", "alt": "PGM Putter Range"}], "localizedPhotos": {"zh": [], "en": [{"src": "assets/images/category-putter.webp", "alt": "PGM Putter Range"}]}, "relatedProducts": [], "introEn": "Explore PGM putter models, including the #PT three-line alignment reference. Specifications are confirmed by model.", "introZh": "\u4e86\u89e3 PGM \u63a8\u6746\u578b\u53f7\uff0c\u5305\u62ec #PT \u4e09\u7ebf\u7784\u51c6\u53c2\u8003\u6b3e\u3002\u5177\u4f53\u89c4\u683c\u6839\u636e\u578b\u53f7\u786e\u8ba4\u3002", "infoEn": "Putter head shape, weight, lie, loft, shaft, grip and assembled length may vary by model. Review the relevant product sheet for confirmed values.", "infoZh": "\u63a8\u6746\u7684\u6746\u5934\u5f62\u72b6\u3001\u91cd\u91cf\u3001Lie\u3001Loft\u3001\u6746\u8eab\u3001\u63e1\u628a\u53ca\u7ec4\u6746\u957f\u5ea6\u53ef\u80fd\u56e0\u578b\u53f7\u800c\u4e0d\u540c\uff0c\u8bf7\u4ee5\u5bf9\u5e94\u4ea7\u54c1\u89c4\u683c\u8868\u4e3a\u51c6\u3002", "fields": ["Head shape", "Head material / finish", "Head weight", "Lie angle", "Loft", "Shaft", "Grip", "Assembled length"], "specs": null, "specContent": null, "specOptions": [], "configuration": {"titleZh": "\u6c9f\u901a\u8fd9\u6b3e\u4ea7\u54c1\u7684\n\u914d\u7f6e\u9700\u6c42\u3002", "titleEn": "Discuss how to configure\nthis product.", "introZh": "\u4ee5\u4e0b\u662f\u5f53\u524d\u578b\u53f7\u6216\u7cfb\u5217\u7684\u914d\u7f6e\u6c9f\u901a\u65b9\u5411\uff0c\u5b9e\u9645\u9009\u9879\u9700\u5728\u6c9f\u901a\u540e\u786e\u8ba4\u3002", "introEn": "Use these points to discuss the selected model or range. Available options are confirmed for each enquiry.", "cards": [{"titleZh": "\u54c1\u724c\u6807\u8bc6", "titleEn": "Brand identity", "copyZh": "\u6c9f\u901a\u6240\u9009\u63a8\u6746\u4ea7\u54c1\u7684 LOGO \u4f4d\u7f6e\u4e0e\u54c1\u724c\u5448\u73b0\u65b9\u5f0f\u3002", "copyEn": "Discuss logo placement and brand presentation for the selected putters product."}, {"titleZh": "\u6746\u8eab\u4e0e\u63e1\u628a\u914d\u7f6e", "titleEn": "Shaft & grip configuration", "copyZh": "\u6839\u636e\u6240\u9009\u63a8\u6746\u578b\u53f7\uff0c\u8bc4\u4f30\u9002\u7528\u9009\u9879\u5e76\u786e\u8ba4\u53ef\u63d0\u4f9b\u7684\u914d\u7f6e\u3002", "copyEn": "Review applicable options and confirm the available configuration against the selected putters model."}, {"titleZh": "\u6746\u5934\u5957\u4e0e\u5305\u88c5", "titleEn": "Headcover & packaging", "copyZh": "\u6838\u5bf9\u6240\u9009\u578b\u53f7\u7684\u5305\u88c5\u3001\u4ea7\u54c1\u5448\u73b0\u53ca\u76f8\u5173\u914d\u4ef6\u9700\u6c42\u3002", "copyEn": "Review packaging, presentation and related accessory requirements for the selected model."}]}, "customizations": ["Brand identity", "Shaft & grip configuration", "Headcover & packaging"], "related": ["wedges", "irons", "driver"], "videos": []}, "bags": {"id": "bags", "categoryEn": "Bags & Accessories", "categoryZh": "\u7403\u5305\u4e0e\u914d\u4ef6", "image": "assets/images/category-bags-accessories.webp", "showOnSite": false}, "shafts": {"id": "shafts", "categoryEn": "Shafts", "categoryZh": "\u6746\u8eab", "image": "assets/images/category-shafts.webp", "showOnSite": false}, "grips": {"id": "grips", "categoryEn": "Grips", "categoryZh": "\u63e1\u628a", "image": "assets/images/category-grips.webp", "showOnSite": false}});
  RELATED_PRODUCTS = {"managed-mtg088": {"id": "managed-mtg088", "kind": "model", "categoryId": "golf-set", "image": "assets/images/managed-products/managed-mtg088/efcbb8ac2122acb15b2c7d6c575eeb57038324252c1035f3f11c286259af0f90.jpg", "titleEn": "MtG088 Men\u2019s Golf Club Set", "titleZh": "MtG088 \u7537\u58eb\u9ad8\u5c14\u592b\u7403\u6746\u5957\u88c5"}, "mg088": {"id": "mg088", "kind": "model", "categoryId": "driver", "image": "assets/images/managed-products/mg088/0e020a7e4a281a5bb6c85c02ae5c7dc546c2f86042ff0d8eb9a086ff081be056.jpg", "titleEn": "MG088 Driver", "titleZh": "MG088 \u4e00\u53f7\u6728"}, "managed-mmtg108": {"id": "managed-mmtg108", "kind": "model", "categoryId": "golf-set", "image": "assets/images/managed-products/managed-mmtg108/cfbcfb8e5595d3a0ab320fff36246d2eca4eecc84e7ede93d7aecb839a27616d.jpg", "titleEn": "MMTG108 \"Little Bird\" Series Complete Golf Club Set", "titleZh": "MMTG108\u5c0f\u9e1f\u7cfb\u5217\u9ad8\u5c14\u592b\u7403\u6746\u5168\u5957"}, "managed-mmtg113": {"id": "managed-mmtg113", "kind": "model", "categoryId": "golf-set", "image": "assets/images/managed-products/managed-mmtg113/77f09b3473288370924f5e3bef987d09cdb1dabe58e8a53fea0f35f795c91ad4.jpg", "titleEn": "MMTG113 Men\u2019s Premium Professional Golf Club Set (Full Set)", "titleZh": "MMTG113\u9ad8\u5c14\u592b\u7403\u6746\u5168\u5957\u7537\u58eb\u9ad8\u7aef\u804c\u4e1a\u5957\u6746"}, "managed-mmtg112": {"id": "managed-mmtg112", "kind": "model", "categoryId": "hybrid", "image": "assets/images/managed-products/managed-mmtg112/19d33fd64fd0bf8f864a9de9a1556614734a64e04b5f7dfe46fbe50fe3384d33.jpg", "titleEn": "MMTG112 MEGA male golf club", "titleZh": "MMTG112 MEGA\u7537\u58eb\u9ad8\u5c14\u592b\u6df7\u5408\u6746\u94c1\u6746\u7ec4"}, "managed-mjrtig020": {"id": "managed-mjrtig020", "kind": "model", "categoryId": "irons", "image": "assets/images/managed-products/managed-mjrtig020/28367a67be04712a93562ef680e52405c8abdbd5f5bce15fc9bb1a585839e6fc.jpg", "titleEn": "MJRTIG020 Children's 7-iron golf club", "titleZh": "MJRTIG020 \u513f\u7ae5\u9ad8\u5c14\u592b\u7403\u6746\u513f\u7ae57\u53f7\u94c1"}, "managed-tig088": {"id": "managed-tig088", "kind": "model", "categoryId": "irons", "image": "assets/images/managed-products/managed-tig088/ced539408c45f5cfc2d45f880dd4a8bf3b117c2b76b8dad0cd2e16ed1a19749b.jpg", "titleEn": "TIG088 20TH Forged Soft Iron Men\u2019s 7-Iron Golf Club", "titleZh": "TIG088 20TH\u953b\u9020\u8f6f\u94c1\u7537\u58eb7\u53f7\u94c1\u9ad8\u5c14\u592b\u7403\u6746"}, "managed-sg012": {"id": "managed-sg012", "kind": "model", "categoryId": "wedges", "image": "assets/images/managed-products/managed-sg012/0f4b54f3696ae88594e83ecdc273b13a75105026a0ecfc747525316a50af3a1a.jpg", "titleEn": "SG012 Golf Sand Wedge (52\u00b0/56\u00b0) \u2013 Wedge / Chipper / Sand Club / Short Iron for Bunker Play", "titleZh": "SG012 \u9ad8\u5c14\u592b\u7403\u6746\u6c99\u6746 52\u5ea656\u5ea6\u6316\u8d77\u6746/\u5207\u6746/S\u6746/\u6c99\u5751\u77ed\u94c1\u6746"}, "managed-mtug113": {"id": "managed-mtug113", "kind": "model", "categoryId": "putter", "image": "assets/images/managed-products/managed-mtug113/0f5c232dae53550cc6a7636a649a20f4cf7682ced56fc7ff9646c3fabbbb8c05.jpg", "titleEn": "MTUG113 Three-Line Alignment Golf Putter", "titleZh": "MTUG113\u4e09\u7ebf\u7784\u51c6\u9ad8\u5c14\u592b\u63a8\u6746"}, "managed-mjrtug020": {"id": "managed-mjrtug020", "kind": "model", "categoryId": "putter", "image": "assets/images/managed-products/managed-mjrtug020/27e55f71f0d2943ebc0483002624ed21a073e724e4a974dfbf7202678a5e4c50.jpg", "titleEn": "MJRTUG020 Children\u2019s Golf Putter", "titleZh": "MJRTUG020 \u513f\u7ae5\u9ad8\u5c14\u592b\u63a8\u6746"}, "managed-tug062": {"id": "managed-tug062", "kind": "model", "categoryId": "putter", "image": "assets/images/managed-products/managed-tug062/52cd5e17774499932a3de708d980ba3bc040ffbf90c7ad80ef258d17291de84f.jpg", "titleEn": "TUG062 Investment-Cast Stainless Steel Golf Putter", "titleZh": "TUG062\u4e0d\u9508\u94a2\u94f8\u9020\u9ad8\u5c14\u592b\u7403\u6746\u63a8\u6746"}};

  const params = new URLSearchParams(window.location.search);
  const requestedId = (params.get('id') || (!params.has('category') ? 'mg088' : '')).toLowerCase();
  const requestedCategory = (params.get('category') || '').toLowerCase();
  const product = PRODUCTS[requestedId] || null;
  const category = product ? CATEGORIES[product.categoryId] : CATEGORIES[requestedCategory] || null;
  const isRangePage = !product && Boolean(category);

  const main = document.getElementById('main');
  if (!category || (product || category).showOnSite === false) {
    const description = document.querySelector('meta[name="description"]');
    const updateUnavailableTitle = () => {
      const title = document.body.dataset.lang === 'zh' ? '未找到产品' : 'Product not found';
      document.title = `${title} | PGM × YIBANG`;
      if (description) description.content = title;
    };
    const floatingWhatsapp = document.querySelector('.floating-whatsapp');
    if (floatingWhatsapp) floatingWhatsapp.href = 'https://wa.me/8613670670576';
    updateUnavailableTitle();
    document.addEventListener('site-language-change', updateUnavailableTitle);
    if (main) {
      main.innerHTML = `
        <section class="detail-not-found detail-shell">
          <p class="detail-section-kicker"><span class="lang-en">PRODUCT / NOT FOUND</span><span class="lang-zh">未找到产品</span></p>
          <h1><span class="lang-en">Product details are not available.</span><span class="lang-zh">暂无可查看的产品详情。</span></h1>
          <p><span class="lang-en">This product or category is unavailable in the current catalogue.</span><span class="lang-zh">当前产品目录中暂无该产品或类别可供查看。</span></p>
          <a class="detail-button detail-button-primary" data-preserve-language href="products.html#collection"><span class="lang-en">BACK TO GOLF CLUBS</span><span class="lang-zh">返回球杆产品</span><span aria-hidden="true">↗</span></a>
        </section>`;
    }
    return;
  }

  const record = product || {
    id: `range-${category.id}`,
    model: '',
    categoryId: category.id,
    titleEn: category.titleEn,
    titleZh: category.titleZh,
    introEn: category.introEn,
    introZh: category.introZh,
    infoEn: category.infoEn,
    infoZh: category.infoZh,
    specNoteEn: 'This is a category-level specification guide. Values and available options are confirmed for each model; no single specification is assigned to the entire range.',
    specNoteZh: '本页面为类别级参数参考。具体数值与可选配置需按每个型号确认，不将单一参数套用于整个系列。',
    images: category.images?.length ? category.images : [{ src: category.image, alt: `${category.titleEn} category reference image` }],
    localizedPhotos: category.localizedPhotos,
    mainImages: category.mainImages,
    videos: category.videos,
    specOptions: category.specOptions,
    specContent: category.specContent,
    specs: category.specs ?? category.fields.map(field => ({ labelEn: field, labelZh: translateField(field), valueEn: 'Confirm by model', valueZh: '按具体型号确认' })),
    highlights: [],
    configuration: category.configuration,
    customizations: (category.customizations || []).map(name => ({
      titleEn: name,
      titleZh: translateCustomization(name),
      copyEn: customizationCopy(name, category.categoryEn),
      copyZh: customizationCopyZh(name, category.categoryZh)
    })),
    related: category.related,
    relatedProducts: category.relatedProducts
  };

  function translateField(field) {
    const map = {
      'Loft':'Loft 角','Head construction':'杆头结构','Face design / material':'击球面设计 / 材料','Face material / design':'击球面材料 / 设计',
      'Shaft material':'杆身材料','Flex':'硬度','Club length':'球杆长度','Head weight':'杆头重量','Grip':'握把',
      'Head material':'杆头材料','Set composition':'套杆组成','Shaft type / material':'杆身类型 / 材料','Lie / Loft':'Lie / Loft 角',
      'Bounce':'反弹角','Sole / grind':'杆底 / 打磨设计','Finish':'表面处理','Head shape':'杆头形状','Head material / finish':'杆头材料 / 表面处理',
      'Lie angle':'Lie 角','Shaft':'杆身','Assembled length':'组杆长度','Model / series':'型号 / 系列','Material':'材料','Weight':'重量',
      'Torque':'扭矩','Kick point':'弯曲点','Grip model':'握把型号','Size / core':'尺寸 / 内径','Texture':'表面纹理','Colour':'颜色',
      'Branding':'品牌标识','Product type':'产品类型','Divider configuration':'分隔结构','Pocket layout':'口袋布局','Dimensions':'尺寸','Branding / packaging':'品牌标识 / 包装'
    };
    return map[field] || field;
  }

  function translateCustomization(name) {
    const map = {
      'Brand identity':'品牌标识','Head & shaft configuration':'杆头与杆身配置','Shaft & grip configuration':'杆身与握把配置',
      'Set & component configuration':'套杆与部件配置','Head finish & configuration':'杆头表面处理与配置','Shaft specification review':'杆身规格评估',
      'Material & texture review':'材料与纹理评估','Material & structure review':'材料与结构评估','Logo & brand application':'LOGO 与品牌应用','Logo application':'LOGO 应用',
      'Headcover & packaging':'杆头套与包装','Packaging':'包装方案','Brand graphics':'品牌图案'
    };
    return map[name] || name;
  }

  function customizationCopy(name, categoryName) {
    if (/brand|logo|graphics/i.test(name)) return `Discuss logo placement and brand presentation for the selected ${categoryName.toLowerCase()} product.`;
    if (/packaging|headcover/i.test(name)) return `Review packaging, presentation and related accessory requirements for the selected model.`;
    return `Review applicable options and confirm the available configuration against the selected ${categoryName.toLowerCase()} model.`;
  }

  function customizationCopyZh(name, categoryName) {
    if (/brand|logo|graphics/i.test(name)) return `沟通所选${categoryName}产品的 LOGO 位置与品牌呈现方式。`;
    if (/packaging|headcover/i.test(name)) return '核对所选型号的包装、产品呈现及相关配件需求。';
    return `根据所选${categoryName}型号，评估适用选项并确认可提供的配置。`;
  }

  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element && value !== undefined && value !== null) element.textContent = value;
  };
  document.body.dataset.productId = record.id;
  document.body.dataset.productMode = isRangePage ? 'range' : 'model';
  document.title = `${record.titleEn} | ${isRangePage ? 'Product Range' : 'Product Details'} | PGM × YIBANG`;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = `${record.titleEn} product information, model-specific specifications and customization enquiries with PGM × YIBANG.`;

  setText('detail-breadcrumb-category-en', category.categoryEn);
  setText('detail-breadcrumb-category-zh', category.categoryZh);
  setText('detail-breadcrumb-model-en', record.model || 'Product Range');
  setText('detail-breadcrumb-model-zh', record.model || '产品系列');
  setText('detail-eyebrow-en', `PGM / GOLF CLUBS / ${category.categoryEn.toUpperCase()}`);
  setText('detail-eyebrow-zh', `PGM / 高尔夫球杆 / ${category.categoryZh}`);
  setText('detail-model-name', record.model);
  setText('product-title-en', record.titleEn);
  setText('product-title-zh', record.titleZh);
  setText('product-intro-en', record.introEn);
  setText('product-intro-zh', record.introZh);
  setText('detail-category-en', category.categoryEn);
  setText('detail-category-zh', category.categoryZh);
  setText('detail-quick-model-en', record.model || 'Range enquiry');
  setText('detail-quick-model-zh', record.model || '系列咨询');
  const modelLabel = document.getElementById('detail-model-label');
  if (modelLabel) modelLabel.hidden = isRangePage;

  setText('detail-fact1-label-en', 'PRODUCT CATEGORY');
  setText('detail-fact1-label-zh', '产品类别');
  setText('detail-fact2-label-en', isRangePage ? 'PRODUCT RANGE' : 'MODEL REFERENCE');
  setText('detail-fact2-label-zh', isRangePage ? '产品系列' : '型号参考');
  setText('detail-fact3-label-en', 'CUSTOMIZATION');
  setText('detail-fact3-label-zh', '定制合作');
  setText('detail-cooperation', 'OEM / ODM');

  const hasHighlights = Array.isArray(record.highlights) && record.highlights.length > 0;
  const highlightsSection = document.getElementById('detail-highlights');
  if (highlightsSection) highlightsSection.hidden = !hasHighlights;
  if (hasHighlights) {
    setText('detail-highlights-title-en', 'Designed around the details.');
    setText('detail-highlights-title-zh', '从关键细节，了解产品。');
    const grid = document.getElementById('detail-highlights-grid');
    if (grid) {
      grid.innerHTML = '';
      record.highlights.forEach((item, index) => {
        const article = document.createElement('article');
        article.className = 'detail-highlight-card';
        article.innerHTML = `<span class="detail-custom-index">0${index + 1}</span><h3 class="lang-en"></h3><h3 class="lang-zh"></h3><p class="lang-en"></p><p class="lang-zh"></p>`;
        const enHeading = article.querySelector('h3.lang-en');
        const zhHeading = article.querySelector('h3.lang-zh');
        const enCopy = article.querySelector('p.lang-en');
        const zhCopy = article.querySelector('p.lang-zh');
        if (enHeading) enHeading.textContent = item.titleEn;
        if (zhHeading) zhHeading.textContent = item.titleZh;
        if (enCopy) enCopy.textContent = item.copyEn;
        if (zhCopy) zhCopy.textContent = item.copyZh;
        grid.appendChild(article);
      });
    }
  }

  const configuration = record.configuration;
  const configurationCards = configuration ? (configuration.cards || []) : (record.customizations || []);
  const showConfiguration = !configuration || configurationCards.length > 0;
  const formatNumber = number => String(number).padStart(2, '0');
  const infoNumber = hasHighlights ? 2 : 1;
  const customNumber = infoNumber + 1;
  const relatedNumber = showConfiguration ? customNumber + 1 : customNumber;
  const enquiryNumber = relatedNumber + 1;
  setText('detail-info-kicker-en', `${formatNumber(infoNumber)} / ${isRangePage ? 'CATEGORY INFORMATION' : 'PRODUCT SPECIFICATIONS'}`);
  setText('detail-info-kicker-zh', `${formatNumber(infoNumber)} / ${isRangePage ? '类别信息' : '产品规格'}`);
  setText('detail-info-heading-en', isRangePage ? 'Review the details that shape each model.' : 'Specifications, clearly presented.');
  setText('detail-info-heading-zh', isRangePage ? '围绕每个型号，确认关键配置。' : '产品规格，清晰呈现。');
  const infoIntro = document.getElementById('detail-info-intro');
  if (infoIntro) infoIntro.hidden = isRangePage;
  setText('detail-info-en', record.infoEn);
  setText('detail-info-zh', record.infoZh);
  setText('detail-spec-note-en', record.specNoteEn);
  setText('detail-spec-note-zh', record.specNoteZh);

  function createSpecBlock(block, language) {
    const title = block?.title?.trim();
    if (block?.type === 'text' && block.text?.trim()) {
      const textBlock = document.createElement('div');
      textBlock.className = 'detail-spec-text';
      if (title) {
        const heading = document.createElement('h3');
        heading.textContent = title;
        textBlock.append(heading);
      }
      const copy = document.createElement('p');
      copy.textContent = block.text;
      textBlock.append(copy);
      return textBlock;
    }
    if (block?.type !== 'table' || !Array.isArray(block.rows)) return null;
    const rows = block.rows.filter(row => Array.isArray(row) && row.length);
    if (!rows.some(row => row.some(value => String(value ?? '').trim()))) return null;

    const scrollArea = document.createElement('div');
    scrollArea.className = 'detail-spec-table-scroll';
    scrollArea.tabIndex = 0;
    scrollArea.setAttribute('role', 'region');
    scrollArea.setAttribute('aria-label', title || (language === 'zh' ? '产品规格表' : 'Product specifications table'));
    const table = document.createElement('table');
    table.className = 'detail-spec-table';
    if (title) {
      const caption = document.createElement('caption');
      caption.textContent = title;
      table.append(caption);
    }
    const header = block.headerRow ? document.createElement('thead') : null;
    if (header) table.append(header);
    const body = document.createElement('tbody');
    const columnCount = Math.max(...rows.map(row => row.length));
    rows.forEach((cells, rowIndex) => {
      const row = document.createElement('tr');
      const isHeader = header && rowIndex === 0;
      for (let index = 0; index < columnCount; index += 1) {
        const value = cells[index] ?? '';
        const isRowLabel = index === 0 && String(value).trim();
        const cell = document.createElement(isHeader || isRowLabel ? 'th' : 'td');
        if (isHeader || isRowLabel) cell.setAttribute('scope', isHeader ? 'col' : 'row');
        cell.textContent = value;
        row.append(cell);
      }
      (isHeader ? header : body).append(row);
    });
    table.append(body);
    scrollArea.append(table);
    return scrollArea;
  }

  const languages = ['en', 'zh'];
  const documentLanguages = new Set();
  const specContent = document.getElementById('detail-spec-content');
  if (specContent) {
    for (const language of languages) {
      const blocks = record.specContent?.[language];
      if (!Array.isArray(blocks)) continue;
      const rendered = blocks.map(block => createSpecBlock(block, language)).filter(Boolean);
      if (!rendered.length) continue;
      const section = document.createElement('div');
      section.className = 'detail-spec-document';
      section.dataset.specLanguage = language;
      section.append(...rendered);
      specContent.append(section);
      documentLanguages.add(language);
    }
  }

  const specList = document.getElementById('detail-spec-list');
  if (specList) {
    const fallbackLanguages = languages.filter(language => !documentLanguages.has(language));
    const specs = fallbackLanguages.length
      ? (record.specs || []).filter(spec => !spec.language || fallbackLanguages.includes(spec.language))
      : [];
    specList.hidden = !specs.length;
    if (fallbackLanguages.length === 1) specList.dataset.specLanguage = fallbackLanguages[0];
    specs.forEach(spec => {
      const row = document.createElement('div');
      if (spec.language) row.dataset.specLanguage = spec.language;
      const dt = document.createElement('dt');
      const en = document.createElement('span'); en.className = 'lang-en'; en.textContent = spec.labelEn || '';
      const zh = document.createElement('span'); zh.className = 'lang-zh'; zh.textContent = spec.labelZh || spec.labelEn || '';
      dt.append(en, zh);
      const dd = document.createElement('dd');
      const valueEn = document.createElement('span'); valueEn.className = 'lang-en'; valueEn.textContent = spec.valueEn || spec.value || '';
      const valueZh = document.createElement('span'); valueZh.className = 'lang-zh'; valueZh.textContent = spec.valueZh || spec.value || spec.valueEn || '';
      dd.append(valueEn, valueZh);
      row.append(dt, dd);
      specList.appendChild(row);
    });
  }

  function setConfigurationVisibility(element, textEn, textZh) {
    element.hidden = !textEn && !textZh;
    if (Boolean(textEn) !== Boolean(textZh)) element.dataset.configurationLanguage = textEn ? 'en' : 'zh';
  }

  function createConfigurationLine(tag, textEn, textZh) {
    const line = document.createElement(tag);
    for (const [language, text] of Object.entries({ en: textEn, zh: textZh })) {
      const label = document.createElement('span');
      label.className = `lang-${language}`;
      label.textContent = text;
      line.append(label);
    }
    setConfigurationVisibility(line, textEn, textZh);
    return line;
  }

  setText('detail-custom-kicker-en', `${formatNumber(customNumber)} / PRODUCT CONFIGURATION`);
  setText('detail-custom-kicker-zh', `${formatNumber(customNumber)} / 产品配置`);
  const configurationSection = document.getElementById('detail-configuration');
  if (configurationSection) configurationSection.hidden = !showConfiguration;
  if (configuration && showConfiguration) {
    const titleEn = configuration.titleEn?.trim();
    const titleZh = configuration.titleZh?.trim();
    if (titleEn || titleZh) {
      setText('detail-custom-heading-en', titleEn || titleZh);
      setText('detail-custom-heading-zh', titleZh || titleEn);
    }
    const introEn = configuration.introEn?.trim() || '';
    const introZh = configuration.introZh?.trim() || '';
    setText('detail-custom-intro-en', introEn);
    setText('detail-custom-intro-zh', introZh);
    const intro = document.getElementById('detail-custom-intro');
    if (intro) setConfigurationVisibility(intro, introEn, introZh);
  }

  const customGrid = document.getElementById('detail-custom-grid');
  if (customGrid && showConfiguration) {
    configurationCards.forEach((item, index) => {
      const article = document.createElement('article');
      const number = document.createElement('span');
      number.className = 'detail-custom-index';
      number.textContent = formatNumber(index + 1);
      const titleEn = item.titleEn?.trim() || item.title?.trim() || item.titleZh?.trim() || '';
      const titleZh = item.titleZh?.trim() || titleEn;
      article.append(number, createConfigurationLine('h3', titleEn, titleZh));
      const copyEn = item.copyEn?.trim() || '';
      const copyZh = item.copyZh?.trim() || '';
      if (copyEn || copyZh) article.append(createConfigurationLine('p', copyEn, copyZh));
      customGrid.append(article);
    });
  }

  setText('detail-related-kicker-en', `${formatNumber(relatedNumber)} / EXPLORE RELATED PRODUCTS`);
  setText('detail-related-kicker-zh', `${formatNumber(relatedNumber)} / 浏览相关产品`);
  setText('detail-contact-kicker-en', `${formatNumber(enquiryNumber)} / PRODUCT ENQUIRY`);
  setText('detail-contact-kicker-zh', `${formatNumber(enquiryNumber)} / 产品询盘`);
  setText('detail-contact-heading-en', isRangePage ? `Discuss the PGM ${category.categoryEn}\nrange for your market.` : `Discuss ${record.titleEn}\nfor your product range.`);
  setText('detail-contact-heading-zh', isRangePage ? `沟通 PGM ${category.categoryZh}\n系列及您的采购计划。` : `沟通 ${record.titleZh}\n及您的采购计划。`);
  setText('detail-contact-copy-en', 'Tell us your target market, configuration needs and project quantity. Our team can follow up with the relevant product information.');
  setText('detail-contact-copy-zh', '告诉我们您的目标市场、配置需求及项目数量，我们将根据需求跟进相关产品资料。');

  function relatedProductsForRecord() {
    if (RELATED_PRODUCTS === null) {
      return [...new Set(record.related || [])].flatMap(categoryId => {
        const related = CATEGORIES[categoryId];
        if (!related || `range-${categoryId}` === record.id) return [];
        return [{
          kind: 'category', categoryId, image: related.image,
          titleEn: related.categoryEn, titleZh: related.categoryZh
        }];
      });
    }

    const candidates = new Map();
    for (const card of Object.values(RELATED_PRODUCTS)) {
      if (card.id !== record.id) candidates.set(card.id, card);
    }
    const selected = [...new Set(record.relatedProducts || [])].map(id => candidates.get(id)).filter(Boolean);
    if (selected.length) return selected;

    const pool = [...candidates.values()];
    return Array.from({ length: Math.min(pool.length, 3) }, () => {
      const index = Math.floor(Math.random() * pool.length);
      return pool.splice(index, 1)[0];
    });
  }

  function createRelatedProductCard(related) {
    const link = document.createElement('a');
    link.className = 'detail-related-card';
    const query = related.kind === 'model' ? `id=${encodeURIComponent(related.id)}` : `category=${encodeURIComponent(related.categoryId)}`;
    link.href = `product-detail.html?${query}`;
    link.setAttribute('data-preserve-language', '');

    const img = document.createElement('img');
    const updateImage = () => {
      const source = document.body.dataset.lang === 'zh' ? (related.imageZh || related.image) : related.image;
      if (img.getAttribute('src') !== source) img.src = source;
    };
    updateImage();
    if (related.imageZh && related.imageZh !== related.image) document.addEventListener('site-language-change', updateImage);
    img.alt = '';
    img.loading = 'lazy';
    const textWrap = document.createElement('span');
    textWrap.className = 'detail-related-copy';
    const en = document.createElement('strong');
    en.className = 'lang-en';
    en.textContent = related.titleEn || related.titleZh;
    const zh = document.createElement('strong');
    zh.className = 'lang-zh';
    zh.textContent = related.titleZh || related.titleEn;
    const arrow = document.createElement('span');
    arrow.className = 'detail-related-arrow';
    arrow.textContent = '↗';
    arrow.setAttribute('aria-hidden', 'true');
    textWrap.append(en, zh, arrow);
    link.append(img, textWrap);
    return link;
  }

  const relatedGrid = document.getElementById('detail-related-grid');
  if (relatedGrid) {
    const cards = relatedProductsForRecord().map(createRelatedProductCard);
    if (cards.length) relatedGrid.replaceChildren(...cards);
    else relatedGrid.remove();
  }

  const studioLink = document.querySelector('.detail-summary .cs-entry');
  if (studioLink && ['driver','fairway','hybrid','irons','wedges','putter'].includes(category.id)) {
    studioLink.href = `oem-odm.html?club=${category.id}&lang=${document.body.dataset.lang}#club-studio`;
  }
  const backLink = document.getElementById('detail-back-link');
  if (backLink) backLink.href = `products.html?category=${encodeURIComponent(category.id)}#collection`;
  const contactLink = document.getElementById('detail-contact-link');
  const consultationLink = document.getElementById('detail-consultation-link');
  const whatsappLink = document.getElementById('detail-whatsapp-link');
  const floatingWhatsapp = document.querySelector('.floating-whatsapp');
  const messageText = isRangePage ? `I am interested in the PGM ${category.categoryEn} range.` : `I am interested in the PGM ${record.model} ${category.categoryEn}.`;
  const message = encodeURIComponent(messageText);
  const inquiryQuery = `?type=wholesale-product-purchasing${record.model ? `&product=${encodeURIComponent(record.model)}` : ''}&category=${encodeURIComponent(category.id)}&source=product-detail`;
  if (contactLink) contactLink.href = `contact.html${inquiryQuery}`;
  const headerInquiry = document.querySelector('.header-cta');
  if (headerInquiry) headerInquiry.href = `project-inquiry.html${inquiryQuery}#project-inquiry-form`;
  if (whatsappLink) whatsappLink.href = `https://wa.me/8613670670576?text=${message}`;
  if (floatingWhatsapp) floatingWhatsapp.href = `https://wa.me/8613670670576?text=${message}`;

  const specOptions = document.getElementById('detail-spec-options');
  const optionGroups = [];
  const currentLanguage = () => document.body.dataset.lang === 'zh' ? 'zh' : 'en';
  const localized = (en, zh) => currentLanguage() === 'zh' ? (zh || en) : (en || zh);
  function choicePhoto(option) {
    if (!option) return null;
    const { choice, failedSources } = option;
    const photo = choice.images === undefined ? choice.image : choice.images?.[currentLanguage()];
    return photo?.src && !failedSources.has(photo.src) ? photo : null;
  }

  if (specOptions) {
    (record.specOptions || []).forEach((group, groupIndex) => {
      const choices = (group.choices || []).filter(choice => choice?.labelEn || choice?.labelZh
        || choice?.images?.en?.src || choice?.images?.zh?.src || choice?.image?.src);
      if (!choices.length) return;

      const fieldset = document.createElement('fieldset');
      fieldset.className = 'detail-spec-option-group';
      const legend = document.createElement('legend');
      const list = document.createElement('div');
      list.className = 'detail-spec-choices';
      fieldset.append(legend, list);
      const options = choices.map(choice => {
        const option = document.createElement('label');
        option.className = 'detail-spec-choice';
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = `detail-spec-option-${groupIndex + 1}`;
        const content = document.createElement('span');
        content.className = 'detail-spec-choice-content';
        const label = document.createElement('span');
        const image = document.createElement('img');
        image.alt = '';
        image.loading = 'lazy';
        image.hidden = true;
        content.append(image, label);
        option.append(input, content);
        list.append(option);
        const item = { choice, input, label, option, content, image, failedSources: new Set() };
        const select = () => { if (input.checked) selectSpecChoice(item); };
        input.addEventListener('click', select);
        input.addEventListener('change', select);
        image.addEventListener('error', () => failChoicePhoto(item, image.getAttribute('src')));
        return item;
      });
      optionGroups.push({ group, legend, options });
      specOptions.append(fieldset);
    });
    specOptions.hidden = optionGroups.length === 0;
  }

  function updateOptionsAndConsultation() {
    const chinese = currentLanguage() === 'zh';
    const selections = [];
    optionGroups.forEach(({ group, legend, options }) => {
      const groupTitle = localized(group.titleEn, group.titleZh) || localized('Options', '选项');
      legend.textContent = groupTitle;
      options.forEach((item, index) => {
        const { choice, input, label, option, content, image } = item;
        const photo = choicePhoto(item);
        const name = localized(choice.labelEn, choice.labelZh) || photo?.alt || localized(`Option ${index + 1}`, `选项 ${index + 1}`);
        label.textContent = name;
        label.hidden = Boolean(photo);
        input.setAttribute('aria-label', name);
        option.title = photo ? name : '';
        content.classList.toggle('detail-spec-choice-image', Boolean(photo));
        image.hidden = !photo;
        if (photo && image.getAttribute('src') !== photo.src) image.src = photo.src;
        if (input.checked) selections.push(chinese ? `${groupTitle}：${name}` : `${groupTitle}: ${name}`);
      });
    });
    if (consultationLink) {
      const name = localized(record.titleEn, record.titleZh);
      const greeting = chinese ? `您好，我想咨询 ${name}。` : `Hello, I’m interested in ${name}.`;
      const text = [greeting, ...selections].join('\n');
      consultationLink.href = `https://wa.me/8613670670576?text=${encodeURIComponent(text)}`;
    }
  }

  const videoSection = document.getElementById('detail-videos');
  const videoGrid = document.getElementById('detail-video-grid');
  const videos = (record.videos || []).filter(video => video?.src);
  if (videoSection && videoGrid && videos.length > 1) {
    const players = videos.slice(1).map(({ src }) => {
      const video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.src = src;
      return video;
    });
    function updateVideoLabels() {
      const chinese = document.body.dataset.lang === 'zh';
      players.forEach((video, index) => {
        const label = chinese ? `产品视频 ${index + 2}` : `Product video ${index + 2}`;
        video.setAttribute('aria-label', label);
      });
    }
    updateVideoLabels();
    document.addEventListener('site-language-change', updateVideoLabels);
    videoGrid.append(...players);
    videoSection.hidden = false;
  }

  // Accessible image gallery: options preview independently of the selected gallery item.
  const mainImage = document.getElementById('detail-main-image');
  const mainVideo = document.getElementById('detail-main-video');
  const thumbnailContainer = document.getElementById('detail-thumbnails');
  const zoomButton = document.getElementById('detail-zoom');
  const lightbox = document.getElementById('detail-lightbox');
  const lightboxImage = document.getElementById('detail-lightbox-image');
  const lightboxCaption = document.getElementById('detail-lightbox-caption');
  const closeButton = document.getElementById('detail-lightbox-close');
  const previousButton = document.getElementById('detail-lightbox-prev');
  const nextButton = document.getElementById('detail-lightbox-next');
  const hasMainVideo = Boolean(mainVideo && videos.length);

  let images = [];
  let activeIndex = 0;
  let activeVideo = hasMainVideo;
  let previewChoice = null;
  let previousFocus = null;
  let touchStartX = null;
  let thumbnails = [];
  let videoThumb = null;
  let imageTimer;

  function photosForLanguage() {
    const photos = record.localizedPhotos;
    const language = currentLanguage();
    const otherLanguage = language === 'zh' ? 'en' : 'zh';
    const selected = (photos?.[language] || []).filter(image => image?.src);
    if (selected.length) return selected;
    const alternate = (photos?.[otherLanguage] || []).filter(image => image?.src);
    if (alternate.length) return alternate;

    const shared = (record.images || []).filter(image => image?.src);
    const lead = record.mainImages?.[language];
    return lead?.src ? [lead, ...shared.slice(1)] : shared;
  }

  function setGalleryImage(element, image, fallbackAlt) {
    if (!element || !image) return;
    if (element.getAttribute('src') !== image.src) element.src = image.src;
    element.alt = image.alt || fallbackAlt || localized(record.titleEn, record.titleZh);
  }

  function galleryPhoto() {
    return choicePhoto(previewChoice) || (activeVideo ? null : images[activeIndex]);
  }

  function updateLightbox() {
    const photo = galleryPhoto();
    if (!photo) return;
    setGalleryImage(lightboxImage, photo, previewChoice?.label.textContent);
    if (lightboxCaption) {
      lightboxCaption.textContent = previewChoice
        ? previewChoice.label.textContent
        : `${formatNumber(activeIndex + 1)} / ${formatNumber(images.length)}`;
    }
  }

  function openLightbox() {
    if (!lightbox || !galleryPhoto()) return;
    previousFocus = document.activeElement;
    updateLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    closeButton?.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    previousFocus?.focus?.();
  }

  function renderGallery(animate = false) {
    if (previewChoice && !choicePhoto(previewChoice)) previewChoice = null;
    const showVideo = activeVideo && !previewChoice;
    const photo = galleryPhoto();
    if (hasMainVideo) {
      mainVideo.hidden = !showVideo;
      mainVideo.parentElement?.classList.toggle('is-video-active', showVideo);
      if (!showVideo && !mainVideo.paused) mainVideo.pause();
    }
    if (zoomButton) zoomButton.hidden = !photo;
    if (mainImage) {
      mainImage.hidden = !photo;
      window.clearTimeout(imageTimer);
      const updateImage = () => {
        setGalleryImage(mainImage, photo, previewChoice?.label.textContent);
        mainImage.style.opacity = '1';
      };
      if (animate && photo && mainImage.getAttribute('src') !== photo.src) {
        mainImage.style.opacity = '0.25';
        imageTimer = window.setTimeout(updateImage, 90);
      } else {
        updateImage();
      }
    }
    if (thumbnailContainer) thumbnailContainer.hidden = !hasMainVideo && images.length <= 1 && !(previewChoice && images.length);
    videoThumb?.classList.toggle('is-active', showVideo);
    videoThumb?.setAttribute('aria-pressed', String(showVideo));
    thumbnails.forEach((button, index) => {
      const active = !showVideo && !previewChoice && index === activeIndex;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    for (const button of [previousButton, nextButton]) {
      if (button) button.hidden = Boolean(previewChoice) || images.length <= 1;
    }
    if (lightbox && !lightbox.hidden) {
      if (photo) updateLightbox();
      else closeLightbox();
    }
  }

  function showImage(index) {
    if (!images.length) return;
    previewChoice = null;
    activeVideo = false;
    activeIndex = (index + images.length) % images.length;
    renderGallery(true);
  }

  function selectSpecChoice(item) {
    updateOptionsAndConsultation();
    const nextPreview = choicePhoto(item) ? item : null;
    if (nextPreview === previewChoice) return;
    previewChoice = nextPreview;
    renderGallery(Boolean(previewChoice));
  }

  function failChoicePhoto(item, src) {
    if (!src) return;
    item.failedSources.add(src);
    updateOptionsAndConsultation();
    if (previewChoice === item) renderGallery();
  }

  function rebuildThumbnails() {
    if (!thumbnailContainer) return;
    thumbnailContainer.setAttribute('aria-label', localized('Product media thumbnails', '产品媒体缩略图'));
    if (hasMainVideo && !videoThumb) {
      videoThumb = document.createElement('button');
      videoThumb.type = 'button';
      videoThumb.className = 'detail-thumb detail-thumb-video';
      videoThumb.innerHTML = '<span class="lang-en">▶ Video</span><span class="lang-zh">▶ 视频</span>';
      videoThumb.addEventListener('click', () => {
        previewChoice = null;
        activeVideo = true;
        renderGallery();
      });
    }

    thumbnails = images.map((photo, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'detail-thumb';
      button.setAttribute('aria-label', localized(`Show product image ${index + 1}`, `查看产品图片 ${index + 1}`));
      const image = document.createElement('img');
      image.src = photo.src;
      image.alt = '';
      image.loading = 'lazy';
      button.append(image);
      button.addEventListener('click', () => showImage(index));
      return button;
    });
    thumbnailContainer.replaceChildren(...(videoThumb ? [videoThumb, ...thumbnails] : thumbnails));
  }

  function updateDetailLanguage() {
    updateOptionsAndConsultation();
    const previousPhoto = images[activeIndex];
    images = photosForLanguage();
    const matchingIndex = images.findIndex(photo => photo.src === previousPhoto?.src);
    activeIndex = matchingIndex >= 0 ? matchingIndex : Math.max(0, Math.min(activeIndex, images.length - 1));
    rebuildThumbnails();
    zoomButton?.setAttribute('aria-label', localized('Enlarge product image', '放大产品图片'));
    if (hasMainVideo) mainVideo.setAttribute('aria-label', localized('Product video 1', '产品视频 1'));

    let captionEn = 'Product range reference image';
    let captionZh = '产品类别参考图片';
    if (hasMainVideo) {
      captionEn = 'Select a thumbnail to switch between video and images';
      captionZh = '点击缩略图切换视频和图片';
    } else if (images.length > 1) {
      captionEn = 'Product image gallery · Select a thumbnail to view details';
      captionZh = '产品图库 · 点击缩略图切换查看';
    }
    setText('detail-gallery-caption-en', captionEn);
    setText('detail-gallery-caption-zh', captionZh);
    renderGallery();
  }

  zoomButton?.addEventListener('click', openLightbox);
  mainImage?.addEventListener('error', () => {
    const photo = choicePhoto(previewChoice);
    if (photo && mainImage.getAttribute('src') === photo.src) failChoicePhoto(previewChoice, photo.src);
  });
  closeButton?.addEventListener('click', closeLightbox);
  previousButton?.addEventListener('click', () => showImage(activeIndex - 1));
  nextButton?.addEventListener('click', () => showImage(activeIndex + 1));
  lightbox?.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', event => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (previewChoice || images.length <= 1) return;
    if (event.key === 'ArrowLeft') showImage(activeIndex - 1);
    if (event.key === 'ArrowRight') showImage(activeIndex + 1);
  });

  const gallery = document.querySelector('.detail-main-image-wrap');
  gallery?.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
  gallery?.addEventListener('touchend', event => {
    if (touchStartX === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (!galleryPhoto() || images.length <= 1) return;
    if (Math.abs(delta) > 45) showImage(activeIndex + (delta < 0 ? 1 : -1));
  }, { passive: true });

  if (hasMainVideo) {
    mainVideo.addEventListener('error', () => {
      if (!activeVideo) return;
      activeVideo = false;
      activeIndex = 0;
      renderGallery();
    });
    mainVideo.src = videos[0].src;
  }
  updateDetailLanguage();
  document.addEventListener('site-language-change', updateDetailLanguage);
})();
