// Each profile opens its first project. The rest of its field follows automatically.
const quests=[
 ["I design the tools teams use to build, test and share AI workflows.","studio outputs modes onboarding nodes discovery haluvance workflows"],
 ["I’ve worked on both sides of health data, from organizing research to helping care teams follow patients at home.","cardiac polly gdc elder owkin trials"],
 ["I turn written procedures into AI workflows and design where people step in.","workflows studio haluvance cash materials ask fitsense momecho gdc"],
 ["I’ve explored how people find credit and how businesses plan cash services.","credmitra cash workflows positioning"],
 ["I design connected products that turn sensor readings into useful prompts for people.","momecho aquasense cardiac"],
 ["I study how people exercise, shop and care for themselves to find small changes that make daily tasks easier.","bigbasket fitsense elder momecho credmitra"],
 ["I explore what people want, how they discover products and what’s worth building next.","yvette events teardowns discovery growth goodmonk"]
].map(([intro,ids])=>({intro,items:ids.split(" ")}));
