import { ref } from "vue";

//数据
const projects = ref([
  //1.代码
  {
    id: 1,
    type: "code", //code/video/photo/design（区分四类）
    title: "艺术之旅",
    description:
      "传统博物馆网址普遍存在以下问题：静态内容展示为主，缺乏交互性；针对这些，本项目创建一个交互性强、观赏性高的世界名画介绍网站。包括用户注册登录系统，画作展示，可交互式浏览，艺术知识挑战，艺术史展示等功能。",
    techStack: ["HTML5", "CSS3", "JavaScript"], // 技术栈数组
    cover: "/covers/艺术之旅.png", // 封⾯图
    demo: "https://demo.example.com", // 演⽰链接，视频类放 MP4 路径
    github:
      "https://rebellion656.github.io/art-h5/WorldFamousPaintingsEnhanced.html", // 源码链接
    status: "completed", // 'ongoing' | 'completed'
    tags: ["前端", "H5网页"], // 标签数组
    //createTime: 1700000000000, // 时间戳    ？？？
    resource: [], //摄影 / 设计放原图 / PDF 路径
  },
  //2.视频类
  {
    id: 2,
    type: "video",
    title: "《武汉话》",
    description:
      "《武汉话》聚焦大众对武汉话“凶”的固有印象，挖掘其语言根源——低频语调、直白句式与码头文化和地理因素相融，更与武汉人“直来直去”的性格深度绑定。然而，随着普通话普及，这门方言正悄然蜕变：发音趋缓、语气减轻，标志性的“凌厉感”弱化。我们深入武汉的大街小巷，捕捉武汉话的变化，展现武汉话的真实模样。",
    techStack: ["PR", "剪映"],
    tags: ["视频", "创作"],
    demo: "/videos/《武汉话》.mp4", // 视频文件放 public/videos/
    github: "",
    status: "completed",
    cover: "/covers/武汉话.jpg", // 视频封面图
    resource: [],
  },
  // 3. 摄影类
  {
    id: 3,
    type: "photo",
    title: "《童话》",
    description: "童话风格的写真",
    techStack: ["相机", "PS"],
    tags: ["摄影", "写真"],
    demo: "",
    github: "",
    status: "completed",
    cover: "/covers/童话封面.jpg", // 摄影缩略图
    resource: [
      "/photos/童话1.jpg",
      "/photos/童话2.jpg",
      "/photos/童话3.jpg",
      "/photos/童话4.jpg",
      "/photos/童话5.jpg",
      "/photos/童话6.jpg",
      "/photos/童话7.jpg",
      "/photos/童话8.jpg",
    ], // 原图地址（放 public/photos/）
  },
  // 4. 设计类
  {
    id: 4,
    type: "design",
    title: "《设计基础》",
    description:
      "这是一本关于「设计初探索」的记录册，以课程训练为脉络，把图腾的符号力量、武汉的城市印象、性别与安全感的情绪感知，都揉进点线面与色彩的语言里。从抽象的视觉构成，到具象的人像矢量、名片与三折页应用，每一个主题都是一次从观察、思考到落地的实验，记录着从基础元素出发，一步步搭建个人设计表达体系的过程。",
    techStack: ["PS", "AI", "CorelDraw"],
    tags: ["设计", "排版"],
    demo: "",
    github: "",
    status: "completed",
    cover: "/covers/设计基础.png", // 设计缩略图
    resource: ["/design/1.png", "/design/3.png", "/design/2.png"], //"/design/book.pdf" PDF/原图地址（放 public/design/）
  },
  {
    id: 5,
    type: "video",
    title: "《AI-MV》",
    description: "本项目以毕业季为主题，结合AI技术制作青春纪念短片MV。",
    techStack: ["AI大模型", "pr"],
    tags: ["视频", "AI生成"],
    demo: "",
    github: "",
    status: "ongoing",
    cover: "/covers/桂中路.JPG",
    resource: ["/photos/1.jpg"], //"/design/book.pdf" PDF/原图地址（放 public/design/）
  },
]);
export { projects };
