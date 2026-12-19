// Shared by index.html and manufacturing.html. Paths are relative to assets/images/.
// A blank fact, film or photo list is omitted. Supply only confirmed figures and cleared photos.
// Each photo: [filename, Chinese caption, English caption]. The first is the cover.
window.factoryTour = {
  facts: [
    ['厂房面积', 'Floor space', ''],
    ['员工人数', 'Employees', ''],
    ['生产设备', 'Production machines', ''],
    ['年产能', 'Annual capacity', '']
  ],
  // For different units by language supply a fourth field after the Chinese value.
  film: '', // Relative site path, e.g. assets/videos/factory.mp4
  panorama: [], // Factory exterior or assembly line
  shipping: [], // Packaging, warehouse and shipment photos
  stations: [
    {
      id: 'design',
      label: ['工程打样', 'Prototyping'],
      name: 'ENGINEERING',
      team: ['自有团队', 'In-house'],
      title: ['从设计图到第一支样杆', 'From a drawing to a prototype'],
      description: ['先用三维模型核对杆头轮廓和杆颈结构，再以实物样件检查杆身配合。打样阶段确认的尺寸与外观，作为后续生产的对照依据。', 'Our engineers review the head profile and hosel geometry in 3D, then check shaft fit on a physical sample. The agreed dimensions and finish guide production.'],
      brief: ['图纸、3D 模型或参考样杆', 'Drawings, a 3D model or a reference club'],
      check: ['杆头轮廓、杆颈与杆身配合', 'Head profile and shaft fit'],
      photos: [
        ['design.webp', '杆头三维设计', 'Clubhead modelling'],
        ['NEW PRODUCT DEVELOPMENT.jpg', '杆头结构评审', 'Clubhead design review'],
        ['3D printing.webp', '杆头打印样件', 'Printed head prototypes'],
        ['development-02.webp', '外观与标识位置示意', 'Finish and logo placement study']
      ]
    },
    {
      id: 'forming',
      label: ['杆头成型', 'Head forming'],
      name: 'HEAD FORMING',
      team: ['专业协作', 'Specialist partner'],
      title: ['铸造和锻造，如何选择？', 'Casting or forging?'],
      description: ['精密铸造先用模具制作蜡模，核对轮廓后，给蜡模挂浆制壳，再脱蜡、浇铸。锻造则通过模具让金属坯料受压成型。工程团队根据杆头材料、结构和目标重量评估两种方案。', 'Investment casting begins with a wax pattern. The pattern is dipped in slurry to build a shell. The wax is removed before casting. Forging shapes a metal blank between dies. Material, geometry and target weight guide the choice.'],
      brief: ['材料、结构图与目标重量', 'Material, geometry and target weight'],
      check: ['蜡模轮廓或锻坯成型状态', 'Wax pattern profile or forged blank'],
      photos: [
        ['COMPONENT ENGINEERING & PROCESS RESOURCES.png', '射蜡工位与杆头蜡模', 'Wax injection station and pattern'],
        ['SPECIALIST PROCESSING.jpg', '蜡模挂浆', 'Wax pattern slurry dipping'],
        ['process-cnc-machining.webp', '锻压设备与模具', 'Forging press and dies'],
        ['process-cnc-machining3.png', '模具中的热坯', 'Heated blank in the die']
      ]
    },
    {
      id: 'milling',
      label: ['CNC 加工', 'CNC machining'],
      name: 'CNC MACHINING',
      team: ['专业协作', 'Specialist partner'],
      title: ['多工位加工，如何保持一致？', 'Matching heads across fixtures'],
      description: ['铁杆头分别固定在专用夹具上。加工前按图纸确认定位基准，加工后对照规格检查杆面和沟槽，比较不同工位加工出的样件。', 'Dedicated fixtures hold the iron heads. Machinists check the setup against the drawing, then compare finished faces and grooves across workstations.'],
      brief: ['标明加工区域和公差的图纸', 'Machined surfaces and tolerances'],
      check: ['装夹位置、杆面与沟槽尺寸', 'Fixture position, face and groove dimensions'],
      photos: [
        ['3CNC.jpg', '三工位杆头装夹', 'Three heads set up for milling'],
        ['development-02.jpg', '铁杆头与杆面沟槽特写', 'Iron face and groove detail']
      ]
    },
    {
      id: 'finishing',
      label: ['表面处理', 'Surface finishing'],
      name: 'SURFACE FINISHING',
      team: ['专业协作', 'Specialist partner'],
      title: ['杆头表面处理后，如何对样？', 'Matching the approved finish'],
      description: ['打磨、抛光后检查杆头边缘和表面纹理。需要烤漆的杆头经喷涂、烘烤后，在相同光线下对照确认样，核对颜色、光泽与漆面均匀度。', 'After grinding and polishing, technicians check the edges and grain. For baked finishes, they spray and bake the heads, then compare color, gloss and coverage with the approved sample under consistent lighting.'],
      brief: ['目标表面效果或实物色样', 'Finish reference or physical swatch'],
      check: ['纹理、色差与光泽', 'Grain, color and gloss'],
      photos: [
        ['COMPONENT ENGINEERING & PROCESS RESOURCES.jpg', '杆头表面处理车间全景', 'Clubhead finishing workshop'],
        ['Precision Golf Iron Spray Painting.jpg', '铁杆头精细喷涂', 'Spray painting an iron head'],
        ['Paint baking.jpg', '杆头漆面烘烤', 'Baking the clubhead finish']
      ]
    },
    {
      id: 'build',
      label: ['整杆装配', 'Club assembly'],
      name: 'CLUB ASSEMBLY',
      team: ['厂内组装', 'In-house'],
      title: ['一套球杆，逐支匹配', 'Building a matched set'],
      description: ['按杆号核对杆头和杆身配置，切割杆身后进行试装与粘接，再安装握把并校准方向。整套球杆装配完成后，按配置单核对杆长和挥重。', 'We match each head to its shaft, cut the shaft, check the fit and bond the components. After installing and aligning the grip, we verify length and swing weight across the set.'],
      brief: ['杆身型号、握把、杆长与套杆组合', 'Shaft, grip, length and set makeup'],
      check: ['部件配合、握把方向与整套规格', 'Component fit, grip alignment and set specifications'],
      photos: [
        ['Build and match the club..jpg', '握把安装工位', 'Grip installation station'],
        ['CLUB ASSEMBLY.jpg', '杆身切割', 'Shaft cutting'],
        ['production-floor-04.png', '杆颈套环打磨', 'Finishing the ferrule at the hosel'],
        ['qc-equipment-01.jpg', '杆身检查', 'Shaft inspection']
      ]
    },
    {
      id: 'inspection',
      label: ['品质检测', 'Inspection'],
      name: 'QUALITY CONTROL',
      team: ['厂内检验', 'In-house'],
      title: ['交付前，核对哪些项目？', 'What do we check before delivery?'],
      description: ['杆头阶段核对重量、角度与外观，成品阶段检查杆长、挥重和整套配置。检验项目随产品而定，每项都对应客户确认的规格。', 'We check head weight, angles and finish, then review club length, swing weight and set makeup. The inspection plan follows the approved specifications for each model.'],
      brief: ['确认样、规格表及验收要求', 'Approved sample and acceptance criteria'],
      check: ['重量、角度、杆长、挥重与外观', 'Weight, angles, length, swing weight and finish'],
      photos: [
        ['QUALITY CONTROL & INSPECTION.jpg', '杆头逐件检查', 'Individual clubhead checks'],
        ['QUALITY & ENGINEERING.jpg', '杆头尺寸检测工位', 'Clubhead measurement station'],
        ['qc-equipment-01 2.png', '用量角器核对杆面角度', 'Checking the face angle with a protractor'],
        ['Confirm quality before delivery.jpg', '角度测量设备', 'Angle measuring equipment'],
        ['qc-equipment-01.png', '推杆杆头定位与测量', 'Positioning a putter head for measurement']
      ]
    }
  ]
};

