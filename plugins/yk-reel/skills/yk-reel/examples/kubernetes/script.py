# Kubernetes in 2 minutes: 16:9 explainer (~2:00, 1440p). (text, mood, [keys], gap_after[, say_text])
# Sources: kubernetes.io/blog/2024/06/06/10-Years-of-Kubernetes (first commit 6 Jun 2014; Borg lineage; "helmsman");
#          CNCF Annual Survey 2025 (Jan 2026): 82% of container users run Kubernetes in production.
SC=[
# 0 COLD OPEN
("It's two in the morning, and one of your servers just died.","tense",["died"],.35),
("Nobody's awake, and nobody gets paged.","tense",["nobody"],.4),
("By the time you wake up, your app has already moved itself somewhere else.","hype",["moved"],.45,"By the time you wake up... your app has already moved itself somewhere else."),
("That's Kubernetes.","payoff",["kubernetes"],.35),
("In the next two minutes, you'll see exactly how it pulls that off.","story",["two"],3.0),
# 5 CH1 the problem
("Modern apps ship in containers: small boxes that hold your code and everything it needs.","story",["containers"],.35),
("One container is easy.","story",["one"],.3),
("Now run five hundred of them, across fifty machines, with traffic doubling every evening.","tense",["hundred","fifty"],.35,"Now run five hundred of them... across fifty machines, with traffic doubling every evening."),
("Deciding which box goes where, and what to do when a machine dies, is a full-time job.","tense",["full-time"],.6),
# 9 CH2 the core idea
("Kubernetes takes that job.","payoff",["job"],.3),
("You don't tell it what to do. You tell it what you want.","payoff",["want"],.35),
("Three copies of my web app, always running.","story",["three"],.35),
("That's your desired state, written in a short file.","story",["desired"],.35),
("Then a control loop compares what you want with what's actually running, every few seconds, forever.","story",["loop"],.35),
("If something is different, it fixes it.","hype",["fixes"],.6),
# 15 CH3 the pieces
("Here's how the pieces fit.","story",["pieces"],.3),
("A cluster is a group of machines, called nodes.","story",["cluster","nodes"],.3),
("Your containers run inside pods, the smallest thing Kubernetes schedules.","story",["pods"],.3),
("A deployment keeps the right number of pods alive.","story",["deployment"],.3),
("And a service gives them one stable address, so traffic always finds a healthy pod.","story",["service"],.3),
("The brain is the control plane. It decides where every pod runs.","story",["control","brain"],.6),
# 21 CH4 back to 2 AM
("So, back to two in the morning.","tense",["two"],.35),
("The node dies, and its pods vanish.","tense",["vanish"],.3),
("The control loop sees two copies instead of three, and starts a new pod on a healthy node.","story",["new"],.35),
("When traffic spikes, it can add pods automatically, and remove them when things calm down.","hype",["add"],.6),
# 25 CH5 origin + close
("The idea grew out of Borg, the system Google uses to run its own services.","story",["borg"],.3),
("Google released Kubernetes as open source in 2014. The name is Greek for helmsman.","story",["2014","helmsman"],.35,"Google released Kubernetes as open source in twenty fourteen. The name is Greek for helmsman."),
("Today, eighty-two percent of teams using containers run it in production.","payoff",["eighty-two"],.45),
("You write down what you want. Kubernetes keeps it true, even at two in the morning.","payoff",["true"],0.0),
]
_CHS=[("It's two in the morning", 'Cold open'), ('Modern apps ship', 'The problem'), ('Kubernetes takes that job', 'The core idea'),
      ("Here's how the pieces fit", 'The pieces'), ('So, back to two', 'Back to 2 AM'), ('The idea grew out of Borg', 'Where it came from')]
CH={next(i for i,r in enumerate(SC) if r[0].startswith(p)):t for p,t in _CHS}
