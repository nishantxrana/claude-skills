# SFX cue sheet for the minimal editorial look: sparse, quiet, only where something appears or changes state.
P('powerdown', wt(0, r'^died'), .55)
P('whoosh', st(2)+.6, .35)                      # pod travels to node-3
P('blip', wt(2, r'^moved'), .4)
P('pop', st(3), .5)                             # "Kubernetes"
P('tick', st(4)+1.0, .35); P('tick', st(4)+1.25, .35); P('tick', st(4)+1.5, .35)
for pat in [r'^code', r'^everything', r'^needs']: P('tick', wt(5, pat), .35)
P('pop', wt(7, r'^hundred'), .4); P('pop', wt(7, r'^fifty'), .4)
for pat in [r'^which', r'^what', r'^machine', r'^dies']: P('tick', wt(8, pat), .3)
P('click', wt(10, r'^tell', 1), .4)
P('tick', wt(11, r'^Three'), .45)
P('blip', wt(14, r'^fixes'), .4)
for si, pat in [(16, r'^cluster'), (16, r'^nodes'), (17, r'^pods'), (18, r'^deployment'), (19, r'^service'), (20, r'^control')]: P('tick', wt(si, pat), .35)
P('powerdown', wt(22, r'^dies'), .45)
P('blip', wt(23, r'^new'), .45)
P('pop', wt(24, r'^add'), .35)
P('tick', wt(25, r'^Borg'), .35); P('tick', wt(26, r'^open'), .35); P('tick', wt(26, r'^helmsman'), .35)
P('pop', wt(27, r'^eighty'), .45)
# v2 additions: kubectl apply, scheduling drops, pod zoom
for k in range(6): P('click', wt(12, r'^short')+k*.13, .18)
P('blip', wt(12, r'^short')+1.0, .35)              # deployment.apps/web created
P('tick', wt(17, r'^pods')+.3, .3)                 # pod anatomy zoom
P('blip', wt(20, r'^decides')+.9, .4)              # scheduler places a pod
P('tick', wt(26, r'^helmsman'), .3)
