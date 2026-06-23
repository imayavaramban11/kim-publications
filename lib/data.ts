export type Book={id:string;slug:string;title:string;author:string;authorId:string;category:string;price:number;rating:number;description:string;isbn:string;date:string;color:string;featured?:boolean};
export type Author={id:string;name:string;role:string;bio:string;initials:string;books:number;color:string};
export const books:Book[]=[
 {id:"1",slug:"the-monsoon-letters",title:"The Monsoon Letters",author:"Mira Sen",authorId:"mira",category:"Literary Fiction",price:499,rating:4.9,description:"A sweeping story of memory, home, and the letters that outlive us.",isbn:"978-81-987654-0-1",date:"12 March 2025",color:"#6F3F35",featured:true},
 {id:"2",slug:"quietly-courageous",title:"Quietly Courageous",author:"Dr. Anaya Rao",authorId:"anaya",category:"Self Growth",price:399,rating:4.8,description:"A practical meditation on choosing courage in ordinary moments.",isbn:"978-81-987654-1-8",date:"28 January 2025",color:"#243B53",featured:true},
 {id:"3",slug:"maps-of-the-unseen",title:"Maps of the Unseen",author:"Kabir Mehta",authorId:"kabir",category:"Poetry",price:349,rating:4.7,description:"Poems tracing the invisible geographies between people.",isbn:"978-81-987654-2-5",date:"07 November 2024",color:"#405D4A",featured:true},
 {id:"4",slug:"small-rooms-big-worlds",title:"Small Rooms, Big Worlds",author:"Nila Thomas",authorId:"nila",category:"Essays",price:449,rating:4.6,description:"Sharp, intimate essays on culture, ambition, and belonging.",isbn:"978-81-987654-3-2",date:"18 September 2024",color:"#8B623E"},
 {id:"5",slug:"the-last-tea-garden",title:"The Last Tea Garden",author:"Mira Sen",authorId:"mira",category:"Historical Fiction",price:549,rating:4.8,description:"One family, three generations, and an inheritance in Assam.",isbn:"978-81-987654-4-9",date:"05 July 2024",color:"#334E3D"},
 {id:"6",slug:"bright-minds",title:"Bright Minds",author:"Arjun Pillai",authorId:"arjun",category:"Young Adult",price:299,rating:4.5,description:"A vivid coming-of-age story for curious young readers.",isbn:"978-81-987654-5-6",date:"20 May 2024",color:"#915F41"}
];
export const authors:Author[]=[
 {id:"mira",name:"Mira Sen",role:"Novelist",bio:"Mira writes lyrical fiction about families, cities, and memory.",initials:"MS",books:4,color:"#DDD0C4"},
 {id:"anaya",name:"Dr. Anaya Rao",role:"Psychologist & Author",bio:"Anaya turns behavioural science into kind, useful guidance.",initials:"AR",books:3,color:"#C7D6DF"},
 {id:"kabir",name:"Kabir Mehta",role:"Poet",bio:"Kabir's spare, luminous poetry has appeared across India.",initials:"KM",books:2,color:"#C8D5C5"},
 {id:"nila",name:"Nila Thomas",role:"Essayist",bio:"Nila explores culture, work, and modern Indian life.",initials:"NT",books:3,color:"#E3D2B8"}
];
export const posts=[
 {slug:"what-every-first-time-author-should-know",category:"Publishing",title:"What every first-time author should know",excerpt:"A clear-eyed guide to timelines, edits, rights, and what happens after your manuscript is accepted.",date:"June 18, 2026",read:"7 min"},
 {slug:"designing-a-cover-that-earns-attention",category:"Design",title:"Designing a cover that earns attention",excerpt:"How strategy, typography, and a sharp visual premise help books stand out without shouting.",date:"June 9, 2026",read:"5 min"},
 {slug:"isbn-explained",category:"The craft",title:"ISBN, explained without the fog",excerpt:"What the number does, when you need a new one, and why it matters for distribution.",date:"May 27, 2026",read:"4 min"}
];
