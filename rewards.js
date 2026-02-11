function retrievelatestlog(){
    const log = JSON.parse(localStorage.getItem("goblinLog")) || [];
    const lastEntry = log[log.length - 1];
    return lastEntry
}

function calculateweightedimpact(impact, feelings){
    const weightedImpact=impact+feelings;
    return weightedImpact
}

function getTreat(weightedImpact){
            let reward;
            if (weightedImpact >= 15) {
                reward = "Step away from the computer. Get your phone out. Order your favourite food on Uber Eats.";
            } else if (weightedImpact >= 12) {
                reward = "Ask your partner for a hug.";
            } else if (weightedImpact >= 8) {
                reward = "Put on a nice face mask.";
            } else if (weightedImpact >= 4) {
                reward = "Look at funny reels on IG for 5 minutes.";
            } else {
                reward = "Do something small that makes you smile.";
            }
            return reward;
        }

document.addEventListener("DOMContentLoaded", function () {
    // console.log("this is my last entry", retrievelatestlog());

    const lastEntry = retrievelatestlog();
    console.log(lastEntry)


    const weightedImpact = calculateweightedimpact(lastEntry.impact, lastEntry.feelings)
    console.log(weightedImpact)

    const myTreat = getTreat(weightedImpact)
    console.log(myTreat)

    const rewardText = `
    Latest Goblin: ${lastEntry.goblin} <br>
    Impact rating: ${weightedImpact} <br>
    Reward: ${myTreat} <br>
    `

    const rewardDiv = document.getElementById("GoblinRecovery")
    rewardDiv.innerHTML = rewardText

    console.log(rewardText)



  });