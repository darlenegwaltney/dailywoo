// One scene per card for the drawn decks. Each deck paints the same symbols in its own world.
// card | place.mood | things, separated by commas: name x y size [tone] [r=turn] [f=mirror]
// tones: l light, a accent, g second accent, m part of the landscape, d dark
// * is the deck's own emblem for the card. W C S P are a wand, cup, sword and pentacle in the deck's own design.
const SCENES = {};
`
the-fool|peak.day|sun 158 48 22,* 98 138 112 l,swap-bag 38 104 34 g,rose 42 236 42 a,sitting-dog 156 244 54 l
the-magician|garden.gold|infinity 100 42 62 g,* 100 128 108 l,W 32 226 92,C 76 250 42,S 124 228 86,P 166 250 40,rose 178 60 30 a f,rose 22 60 30 a
the-high-priestess|hall.night|moon 100 50 22,* 100 144 108 l,berries-bowl 52 254 42 a,scroll-unfurled 148 254 42 g
the-empress|garden.day|starcrown 100 62 44,* 100 146 112 l,wheat 34 238 66 g,wheat 166 238 66 g f,hearts 100 250 38 a
the-emperor|peak.gold|sun 100 46 20,* 100 138 112 l,aries 44 246 46 g,aries 156 246 46 g,crown 100 252 32 a
the-hierophant|hall.gold|* 100 122 108 l,key 80 222 54 g,key 120 222 54 g f,kneeling 34 254 50 l,kneeling 166 254 50 l f
the-lovers|garden.day|sun 100 48 26,* 100 136 92 a,fruit-tree 34 224 78 m,burning-tree 168 224 72 g,snake 34 222 34 a,person 76 250 58 l,person 124 250 58 l
the-chariot|town.dusk|star 60 44 9,star 100 34 11,star 140 44 9,* 100 130 114 l,egyptian-sphinx 48 250 60 d,egyptian-sphinx 152 250 60 l f
strength|garden.gold|infinity 100 42 64 g,* 100 142 118 l,rose 40 250 44 a,lion 156 250 50 g f
the-hermit|snow.night|bigstar 146 56 22,* 104 140 96 l,hooded-figure 60 242 70 a,W 164 220 122
wheel-of-fortune|cloud.night|* 100 150 118 l,egyptian-sphinx 100 66 42 g,snake 32 164 46 a,angel-wings 30 40 34 l,eagle-emblem 170 40 34 l,lion 170 262 36 l f,bull 30 262 36 l
justice|hall.dusk|crown 100 48 38 g,* 100 136 98 l,S 40 220 118 r=180,scales 154 242 60 g
the-hanged-man|wood.dusk|tree-branch 42 52 70 m,tree-branch 158 52 70 m f,halo 100 142 58,* 100 142 100 l,hourglass 154 250 40 g,lotus 46 254 42 a
death|sea.dusk|rise 156 220 24,* 98 128 112 l,white-tower 138 222 34 m,white-tower 176 222 34 m,rose 44 250 48 l,sailboat 86 232 28 g
temperance|sea.gold|sun 100 40 14,* 100 130 112 l,trefoil-lily 34 250 52 a,C 82 252 38,C 118 252 38,stone-path 166 244 60 g
the-devil|hall.storm|* 100 116 116 a,crossed-chains 100 222 58 g,person 48 248 62 l,person 152 248 62 l,flame 100 268 28 a
the-tower|peak.storm|bolt 150 78 100,* 96 158 122 l,crown 52 54 38 g r=-28,falling 32 226 44 a,falling 168 232 44 a f
the-star|sea.night|bigstar 100 56 32,star 38 44 8,star 162 44 8,star 26 92 6,star 174 92 6,star 56 78 6,star 144 78 6,star 100 104 6,* 100 160 88 l,pouring-chalice 44 246 50 g,pouring-chalice 156 246 50 g f
the-moon|sea.night|full 100 58 34,white-tower 24 204 50 m,white-tower 176 204 50 m,* 100 150 84 l,wolf-howl 48 250 46 l,sitting-dog 152 250 46 l f,crab 100 270 32 a
the-sun|garden.gold|sun 100 66 40,* 100 168 80 l,sunflower 34 246 56 a,sunflower 166 246 56 a,horse-head 100 256 46 l
judgement|sea.day|* 100 116 112 l,angel-wings 32 52 44 g,knight-banner 168 56 42 a,coffin 42 248 46 m,coffin 158 248 46 m,embrassed-energy 100 248 54 l
the-world|cloud.day|laurels 100 150 196 g,* 100 146 92 l,angel-wings 30 38 34 l,eagle-emblem 170 38 34 l,lion 170 266 36 l f,bull 30 266 36 l
ace-of-wands|town.day|W 100 158 196,hand-of-god 60 62 74 l,falling-leaf 142 88 24 a,falling-leaf 60 146 22 a,falling-leaf 144 150 20 a f,elven-castle 44 244 46 g
two-of-wands|sea.dusk|W 38 184 168,W 168 184 168,person 100 196 112 l,globe 140 158 40 g,rose 66 254 34 a,rose 134 254 34 l
three-of-wands|sea.gold|sailboat 58 214 34 l,sailboat 128 210 24 l,W 34 188 166,W 140 188 166,W 172 188 166,person 90 206 106 a
four-of-wands|town.gold|W 26 180 176,W 58 180 176,W 142 180 176,W 174 180 176,flowers 74 98 46 a,flowers 126 98 46 a,flowers 100 106 40 g,elven-castle 100 192 56 g,person 80 252 58 l,person 120 252 58 l
five-of-wands|desert.day|W 62 128 150 r=-42,W 138 128 150 r=42,W 100 116 150 r=12,W 74 168 140 r=64,W 128 172 140 r=-58,run 46 246 62 l,run 154 246 62 l f,run 100 250 58 a
six-of-wands|town.gold|W 22 150 130,W 48 142 130,W 74 136 130,W 126 136 130,W 152 142 130,W 178 150 130,laurels 100 72 56 g,mounted-knight 100 212 126 l
seven-of-wands|peak.day|person 100 156 112 l,W 104 138 170 r=52,W 24 244 92 r=10,W 54 250 92 r=6,W 84 254 92 r=-4,W 116 254 92 r=4,W 146 250 92 r=-6,W 176 244 92 r=-10
eight-of-wands|sea.day|W 70 70 130 r=62,W 120 84 130 r=62,W 74 106 130 r=62,W 124 120 130 r=62,W 78 142 130 r=62,W 128 156 130 r=62,W 82 178 130 r=62,W 132 192 130 r=62,house 154 250 36 g
nine-of-wands|peak.dusk|W 18 162 190,W 39 156 190,W 60 152 190,W 80 150 190,W 122 150 190,W 142 152 190,W 162 156 190,W 183 162 190,bandaged 88 222 104 l,W 126 218 128
ten-of-wands|town.dusk|W 52 142 160 r=-24,W 62 138 160 r=-18,W 72 134 160 r=-13,W 84 132 160 r=-8,W 94 130 160 r=-3,W 106 130 160 r=3,W 116 132 160 r=8,W 128 134 160 r=13,W 138 138 160 r=18,W 148 142 160 r=24,back-pain 100 236 92 l,house 172 246 34 g
page-of-wands|desert.day|sun 44 50 18,person 88 180 136 l,W 140 166 196,salamander 42 252 48 a
knight-of-wands|desert.dusk|W 158 118 150 r=18,mounted-knight 98 176 148 l,salamander 38 256 44 a,flame 168 254 42 g
queen-of-wands|garden.gold|stone-throne 100 160 148 m,queen-crown 100 72 46 g,person 100 170 118 l,sunflower 44 180 50 a,W 160 164 178,cat 100 260 52 d,lion 32 252 40 g
king-of-wands|desert.gold|throne-king 94 156 154 l,W 170 156 190,lion 38 252 46 g,salamander 134 256 46 a
ace-of-cups|sea.day|dove 100 50 56 l,C 100 148 116,water-drop 40 130 18 g,water-drop 160 130 18 g,water-drop 48 176 16 g,water-drop 152 176 16 g,hand 100 236 58 l,lotus 38 256 44 a,lotus 162 256 44 a
two-of-cups|garden.day|lion 100 62 52 g,heart-wings 100 108 56 a,person 48 198 126 l,person 152 198 126 l,C 84 176 44,C 116 176 44,snake 100 246 44 a
three-of-cups|garden.gold|C 46 90 50,C 100 72 50,C 154 90 50,three-friends 100 188 148 l,grapes 34 254 42 a,berries-bowl 100 260 40 g,grapes 166 254 42 a f
four-of-cups|wood.day|oak 52 128 142 m,hand-of-god 158 72 50 l,C 160 118 42,meditation 72 222 88 l,C 122 260 34,C 150 260 34,C 178 260 34
five-of-cups|sea.dusk|stone-bridge 150 210 74 g,elven-castle 172 186 30 m,cloak 84 166 138 d,C 32 262 38 r=78,C 72 268 38 r=100,C 110 262 38 r=82,C 148 256 40,C 178 256 40
six-of-cups|town.day|house 156 176 50 g,ages 92 186 92 l,C 34 262 40,C 68 268 40,C 102 262 40,C 136 268 40,C 170 262 40,C 128 118 40,flower-emblem 34 232 28 a,flower-emblem 68 238 28 l,flower-emblem 102 232 28 a,flower-emblem 136 238 28 l,flower-emblem 170 232 28 a,flower-emblem 128 88 28 a
seven-of-cups|cloud.night|C 40 92 38,C 80 76 38,C 120 76 38,C 160 92 38,C 52 172 38,C 100 158 38,C 148 172 38,elven-castle 40 60 30 g,crown 80 46 28 a,snake 120 44 28 l,laurels 160 60 30 g,dragon-head 52 142 30 a,all-seeing-eye 100 126 32 l,diamond-ring 148 140 30 g,person 100 248 80 d
eight-of-cups|sea.night|eclipse 146 56 26,walk 138 196 78 a,C 30 262 36,C 60 262 36,C 90 262 36,C 120 262 36,C 150 262 36,C 45 230 36,C 75 230 36,C 105 230 36
nine-of-cups|hall.gold|C 22 128 36,C 38 98 36,C 60 74 36,C 84 58 36,C 116 58 36,C 140 74 36,C 162 98 36,C 178 128 36,C 100 104 36,meditation 100 216 118 l
ten-of-cups|town.day|rainbow 100 168 84,C 16 168 30,C 24 130 30,C 42 100 30,C 66 80 30,C 90 70 30,C 114 71 30,C 138 82 30,C 160 102 30,C 176 132 30,C 184 168 30,house 100 196 40 g,lovers 74 250 72 l,person 132 262 42 a,person 156 262 42 a
page-of-cups|sea.day|person 84 182 134 l,C 146 158 56,fish 146 112 40 a,lotus 36 256 40 a,lotus 160 258 40 g
knight-of-cups|sea.gold|mounted-knight 92 178 148 l,C 164 104 50,feathered-wing 36 90 40 g,double-fish 158 254 48 a
queen-of-cups|sea.day|stone-throne 100 160 148 m,queen-crown 100 72 46 g,person 100 170 118 l,C 150 166 60,double-fish 46 252 48 a,lily-pads 150 256 46 g
king-of-cups|sea.storm|throne-king 96 156 152 l,C 168 154 54,sailboat 32 200 36 g,double-fish 100 262 50 a
ace-of-swords|peak.storm|laurels 100 72 92 g,S 100 152 208 r=180,crown 100 76 48 a,hand 100 240 60 l,water-drop 50 130 14 g,water-drop 150 130 14 g
two-of-swords|sea.night|moon 150 50 20,blindfold 100 126 96 l,S 66 176 180 r=145,S 134 176 180 r=-145
three-of-swords|cloud.storm|raining 40 210 60 g,raining 160 210 60 g,hearts 100 152 132 a,S 100 140 204,S 72 140 196 r=-26,S 128 140 196 r=26
four-of-swords|hall.dusk|S 62 116 118,S 100 110 118,S 138 116 118,person-in-bed 100 226 140 l,S 100 274 140 r=90,prayer 100 200 40 a
five-of-swords|sea.storm|person 70 176 128 l,S 104 158 150 r=196,S 122 166 146 r=208,S 30 170 146 r=165,S 80 266 110 r=84,S 146 272 100 r=-80,walk 150 214 46 m,walk 178 212 40 m
six-of-swords|sea.dusk|boat 100 246 160,S 52 192 116,S 66 188 116,S 80 184 116,S 94 184 116,S 108 188 116,S 122 192 116,person 148 192 96 l,cowled 118 226 44 a
seven-of-swords|town.gold|medieval-pavilion 42 206 66 g,medieval-pavilion 92 200 46 m,S 70 128 140 r=62,S 78 140 140 r=70,S 82 154 140 r=78,S 80 168 140 r=86,S 76 182 140 r=94,run 112 210 118 l,S 160 236 100,S 182 236 100
eight-of-swords|wood.storm|S 16 180 170,S 36 176 170,S 56 180 170,S 74 172 150,S 126 172 150,S 144 180 170,S 164 176 170,S 184 180 170,bandaged 100 204 128 l,elven-castle 100 58 40 m
nine-of-swords|hall.night|S 100 42 164 r=90,S 100 59 164 r=90,S 100 76 164 r=90,S 100 93 164 r=90,S 100 110 164 r=90,S 100 127 164 r=90,S 100 144 164 r=90,S 100 161 164 r=90,S 100 178 164 r=90,person-in-bed 100 236 142 l,rose 60 268 24 a,rose 100 270 24 g,rose 140 268 24 a
ten-of-swords|sea.dusk|fallen 100 262 136 l r=90,S 40 196 130,S 53 192 130,S 66 196 130,S 79 192 130,S 92 196 130,S 106 192 130,S 119 196 130,S 132 192 130,S 145 196 130,S 158 192 130
page-of-swords|peak.day|raven 44 60 30 d,raven 78 44 22 d,person 90 184 134 l,S 146 150 178 r=200,high-grass 38 256 50 g,high-grass 166 260 44 g
knight-of-swords|cloud.storm|S 162 98 160 r=200,mounted-knight 94 178 152 l,moth 36 74 34 g,raven 44 130 26 d,high-grass 160 262 44 g
queen-of-swords|cloud.day|stone-throne 100 160 148 m,queen-crown 100 72 46 g,person 100 170 118 l,S 152 150 184 r=180,moth 44 108 44 a,raven 40 56 28 d,moth 48 252 36 g
king-of-swords|cloud.dusk|throne-king 94 156 154 l,S 168 150 190 r=184,moth 34 92 42 a,moth 48 252 40 g,pine-tree 142 252 46 m
ace-of-pentacles|garden.day|hand-of-god 100 54 82 l,P 100 140 108,open-gate 100 240 62 g,trefoil-lily 38 250 46 l,trefoil-lily 162 250 46 l
two-of-pentacles|sea.day|galleon 32 206 42 m,galleon 168 206 42 m,infinity 100 128 186 g,P 48 128 54,P 152 128 54,person 100 206 118 l,big-wave 34 258 50 a,big-wave 166 258 50 a f
three-of-pentacles|hall.gold|P 100 56 46,P 66 108 46,P 134 108 46,stone-crafting 100 168 56 g,person 46 214 98 l,robe 154 214 92 a,rose 100 256 36 a
four-of-pentacles|town.dusk|P 100 48 44,person 100 168 146 l,P 100 160 56,P 58 260 44,P 142 260 44
five-of-pentacles|snow.night|P 100 46 38,P 64 72 38,P 136 72 38,P 78 114 38,P 122 114 38,triple-gate 100 172 74 g,back-pain 58 240 76 l,walk 142 238 78 a
six-of-pentacles|town.gold|P 26 96 34,P 52 66 34,P 84 48 34,P 116 48 34,P 148 66 34,P 174 96 34,person 100 168 134 l,scales 148 152 50 g,kneeling 38 250 56 a,kneeling 162 250 56 a f
seven-of-pentacles|garden.day|fruit-tree 58 176 136 m,P 38 124 36,P 76 116 36,P 28 162 36,P 62 156 36,P 94 152 36,P 50 194 36,P 86 256 38,farmer 144 200 126 l
eight-of-pentacles|town.day|P 172 52 34,P 172 88 34,P 172 124 34,P 172 160 34,P 172 196 34,kneeling 60 190 116 l,anvil 112 248 66 g,P 112 212 38,P 34 264 32,P 170 262 32,hammer-drop 120 156 46 a
nine-of-pentacles|garden.gold|grapes 34 92 50 a,grapes 166 92 50 a f,raven 138 116 40 g,person 100 180 136 l,P 32 164 34,P 32 200 34,P 32 236 34,P 168 164 34,P 168 200 34,P 168 236 34,P 70 262 34,P 100 268 34,P 130 262 34,snail 176 272 22 g
ten-of-pentacles|town.gold|elven-castle 100 206 60 g,P 100 40 30,P 60 62 30,P 140 62 30,P 60 102 30,P 140 102 30,P 100 124 30,P 60 144 30,P 140 144 30,P 100 164 30,P 100 200 30,king 40 226 62 l,lovers 156 232 66 l,sitting-dog 82 256 42 a,sitting-dog 114 258 38 a f
page-of-pentacles|garden.day|person 86 184 134 l,P 146 120 62,oak 166 218 50 m,sprout 36 256 44 a,flowers 146 258 40 g
knight-of-pentacles|desert.gold|mounted-knight 96 178 148 l,P 164 96 54,plow 100 262 80 g,oak-leaf 32 74 32 a
queen-of-pentacles|garden.gold|stone-throne 100 160 148 m,queen-crown 100 72 46 g,person 100 170 118 l,P 100 190 58,rose 36 90 40 a,rose 164 90 40 a f,rabbit 154 254 50 l,flowers 44 254 46 a
king-of-pentacles|town.gold|throne-king 94 150 150 l,P 164 176 58,bull 40 250 50 g,grapes 32 90 44 a,elven-castle 168 104 40 m,grapes 156 254 46 a
`.trim().split('\n').forEach(l => { const [id, env, items] = l.split('|'); SCENES[id] = [env, items]; });
// Oracle: place and mood, then companions for the card's own large emblem
const OSCENES = {};
`
quiet-hour|hall.night|moon 150 52 18,moth 44 88 34 a,open-book 100 248 60 g
warm-bed|hall.dusk|moon 146 54 20,star 60 50 8,star 90 38 5,cat 100 250 56 a
teapot|garden.day|sun 156 50 18,coffee-cup 48 248 50 a,flowers 152 248 50 g
umbrella|cloud.storm|raining 40 80 54 g,raining 160 80 54 g,flowers 48 252 46 a,snail 152 256 44 g
heavy-stone|peak.dusk|falling-leaf 40 80 26 a,walk 48 244 66 l,feather 154 240 52 g
still-water|sea.night|full 100 54 26,lily-pads 44 250 54 g,lily-pads 156 254 54 g f,dragonfly 158 96 34 a
nest|wood.day|tree-branch 38 62 64 m,raven 156 82 44 g,house 48 246 48 a,flowers 154 250 46 g
willow|sea.dusk|full 152 54 20,swan 50 246 56 l,high-grass 156 252 50 g
lantern|snow.night|star 44 48 8,star 154 40 6,stone-path 100 246 66 g,walk 44 238 56 a
harp|garden.gold|musical-notes 40 74 44 a,musical-notes 160 80 38 g,rose 44 250 46 a,rose 156 250 46 g f
open-gate|garden.gold|sun 100 48 22,stone-path 100 252 60 g,sunflower 36 244 52 a,sunflower 164 244 52 a
lion|desert.gold|sun 100 48 24,crown 100 246 48 g,high-grass 38 250 50 a,high-grass 162 250 50 a f
torch|peak.night|star 40 50 8,star 158 44 6,person 40 246 58 m,person 68 250 58 m,person 132 250 58 m,person 160 246 58 m
mountain|peak.day|sun 154 46 18,hiking 52 236 70 a,flying-flag 150 238 50 g
wave|sea.storm|sailboat 156 78 40 g,dove 46 72 38 l,double-fish 100 252 56 a
shield|town.dusk|star 100 40 10,thorny-vine 42 246 54 a,thorny-vine 158 246 54 a f,elven-castle 100 248 46 g
arrow|wood.gold|sun 152 50 18,archer 52 236 78 a,stag-head 150 246 54 g
key|hall.gold|star 100 44 12,open-book 52 248 54 g,open-treasure-chest 148 246 56 a
spark|desert.night|star 40 52 8,star 160 48 8,star 124 38 5,musical-notes 44 100 34 g,meditation 100 250 70 a
stairs|cloud.day|sun 150 48 20,walk 52 236 66 a,flying-flag 156 92 40 g
bridge|sea.day|person 34 180 70 a,person 166 180 70 g,paper-boat 100 246 56 l
letter|town.day|dove 150 62 50 l,rose 46 248 48 a,candle-light 152 246 50 g
table|town.dusk|moon 152 48 16,lantern-flame 42 80 44 g,three-friends 100 246 78 a
mirror|hall.night|moon 44 54 16,moth 158 76 38 a,rose 46 250 46 a,person 150 238 68 g
two-hands|garden.day|sun 100 48 20,oak 40 232 72 m,oak 160 232 72 m f,flowers 100 252 48 a
conversation|town.gold|sun 154 48 16,person 52 240 74 a,person 148 240 74 g,coffee-cup 100 256 40 l
dove|cloud.day|rainbow 100 190 84,olive 44 246 52 g,olive 156 246 52 g f
swans|sea.gold|sun 100 46 20,hearts 160 92 28 a,lotus 44 250 46 a,lotus 156 250 46 a
knot|sea.storm|anchor 48 244 56 g,sailboat 156 76 40 l,double-fish 146 250 48 a
bell|town.dusk|moon 48 50 16,dove 156 66 40 l,village 100 246 76 g
seed|garden.day|sun 154 48 20,water-drop 48 76 24 g,water-drop 72 104 18 g,snail 152 254 42 a,plant-roots 52 250 50 g
butterfly|wood.night|moon 100 50 24,candle-light 100 246 54 a,flowers 42 250 46 g,flowers 158 250 46 g
scissors|garden.dusk|falling-leaf 40 72 28 a,falling-leaf 158 84 26 g f,rose 46 250 50 a,snake 154 248 42 g
crossroads|peak.day|sun 46 48 16,hiking 52 238 68 a,pine-tree 156 236 66 m
hourglass|desert.dusk|moon 152 48 18,star 50 50 8,egyptian-sphinx 48 246 60 g,snake 154 254 40 a
paper-boat|sea.gold|sun 152 48 20,double-fish 52 252 54 a,feather 46 80 38 g
storm|cloud.storm|bolt 158 84 80,house 44 92 38 g,falling-leaf 40 240 34 a,falling-leaf 152 250 36 a f
horizon|sea.dusk|star 44 46 7,star 150 40 6,sailboat 50 240 44 l,person 148 240 70 a
broken-chain|peak.gold|dove 46 66 48 l,embrassed-energy 100 246 76 a,sun 156 46 18
music|wood.dusk|moon 46 50 16,harp 48 240 62 g,rabbit 150 250 50 a
`.trim().split('\n').forEach(l => { const [id, env, items] = l.split('|'); OSCENES[id] = [env, items]; });
