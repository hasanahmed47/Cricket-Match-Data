let matches = [
      {
        info: {
          event: { name: "India tour of Australia", 
            match_number: 5 },
          venue: "Brisbane Cricket Ground, Woolloongabba, Brisbane",
          dates: ["2025-11-08"],
          toss: { decision: "field", 
            winner: "Australia" },
          outcome: {
             result: "India won by 5 runs"
            },
          teams: ["India", "Australia"],
          players: {
            India: ["Abhishek Sharma", "Shubman Gill", "SA Yadav", "RK Singh", "AR Patel"],
            Australia: ["MR Marsh", "MW Short", "JP Inglis", "TH David", "JR Philippe"]
          }
        }
      },
      {
        info: {
          event: { name: "Pakistan tour of England", 
            match_number: 2 },
          venue: "Lord's, London",
          dates: ["2025-06-12"],
          toss: { 
            decision: "bat", "winner": "Pakistan" 
        },
          outcome: { 
            result:"Pakistan won by 15 runs" 
        },
          teams: ["Pakistan", "England"],
          players: {
            Pakistan: ["Babar Azam", "Mohammad Rizwan", "Shaheen Afridi", "Shadab Khan"],
            England: ["Jos Buttler", "Ben Stokes", "Harry Brook", "Jofra Archer"]
          }
        }
      },

        {
        info :{
            event: { name: "Afghanistan tour of Srilanka", 
                match_number: 1 },
          venue: "Sheikh Mohammed Bin Zayed Rd , Dubai",
          dates: ["2025-04-11"],
          toss: { decision: "bat", 
            winner: "Srilanka" },
          outcome: { 
            result: "Afghanistan won by 2 runs" 
        },
          teams: ["Afghanistan", "Srilanka"],
          players: {
            Pakistan: ["Babar Azam", "Mohammad Rizwan", "Shaheen Afridi", "Shadab Khan"],
            England: ["Jos Buttler", "Ben Stokes", "Harry Brook", "Jofra Archer"]
        }
      }
    },


     {
        info :{
            event: {
                 name: "South Africa tour of New Zealand", 
                match_number: 3 
            },
          venue: "Sheikh Mohammed Bin Zayed Rd , Dubai",
          dates: ["2025-0-12"],
          toss: { 
            decision: "bat", 
            winner: "Srilanka" 
        },
          outcome: { 
            result: "New Zealand won by 2 runs" 
        },
          teams: ["South Africa", "New Zealand"],
          players: {
            Pakistan: ["Babar Azam", "Mohammad Rizwan", "Shaheen Afridi", "Shadab Khan"],
            England: ["Jos Buttler", "Ben Stokes", "Harry Brook", "Jofra Archer"]
        }
      }
    },


     {
       info: {
    event: { 
        name: "Bangladesh tour of Sri Lanka",
        match_number: 6
    },
    venue: "R. Premadasa Stadium, Colombo",
    dates: ["2025-10-10"],
    toss: { 
        decision: "field", 
        winner: "Sri Lanka" 
    },
    outcome: { 
        result: "Bangladesh won by 7 wickets"
    },
    teams: ["Bangladesh", "Sri Lanka"],
    players: {
        Bangladesh: ["Shakib Al Hasan", "Mushfiqur Rahim", "Tamim Iqbal", "Mustafizur Rahman", "Mahmudullah"],
        "Sri Lanka": ["Kusal Perera", "Dhananjaya de Silva", "Wanindu Hasaranga", "Pathum Nissanka", "Lasith Embuldeniya"]
    }
}

    },


     {
       info: {
    event: { 
        name: "Pakistan tour of India",
        match_number: 5
    },
    venue: "Wankhede Stadium, Mumbai",
    dates: ["2025-09-05"],
    toss: { 
        decision: "bat", 
        winner: "Pakistan" 
    },
    outcome: { 
        result: "India won by 3 wickets"
    },
    teams: ["Pakistan", "India"],
    players: {
        Pakistan: ["Babar Azam", "Shaheen Afridi", "Mohammad Rizwan", "Shadab Khan", "Haris Rauf"],
        India: ["Rohit Sharma", "Virat Kohli", "Jasprit Bumrah", "Shubman Gill", "Ravindra Jadeja"]
    }
}

    },


     {
       info: {
    event: { 
        name: "England tour of West Indies",
        match_number: 4
    },
    venue: "Kensington Oval, Barbados",
    dates: ["2025-08-12"],
    toss: { 
        decision: "field", 
        winner: "West Indies" 
    },
    outcome: { 
        result: "England won by 45 runs"
    },
    teams: ["England", "West Indies"],
    players: {
        England: ["Joe Root", "Ben Stokes", "Jos Buttler", "Jofra Archer", "Sam Curran"],
        "West Indies": ["Kieron Pollard", "Nicholas Pooran", "Jason Holder", "Rashid Khan", "Shai Hope"]
    }
}

    },


     {
       info: {
    event: { 
        name: "South Africa tour of New Zealand",
        match_number: 3
    },
    venue: "Eden Park, Auckland",
    dates: ["2025-07-20"],
    toss: { 
        decision: "bat", 
        winner: "New Zealand" 
    },
    outcome: { 
        result: "South Africa won by 30 runs"
    },
    teams: ["South Africa", "New Zealand"],
    players: {
        "South Africa": ["Temba Bavuma", "Rassie van der Dussen", "Quinton de Kock", "Kagiso Rabada", "Anrich Nortje"],
        "New Zealand": ["Kane Williamson", "Martin Guptill", "Trent Boult", "Tim Southee", "Devon Conway"]
    }
}
   
    }
    ];

    let container = document.getElementById("matches");
    let search = document.getElementById("search");

    search.addEventListener("input", function hasan() {
  let term = this.value.toLowerCase();
  let cards = document.getElementsByClassName("match");

  for (let i = 0; i < cards.length; i++) {
    let cardText = cards[i].innerText.toLowerCase();
    if (cardText.includes(term)) {
      cards[i].style.display = "block";
    } else {
      cards[i].style.display = "none";
    }
  }
});

    for (let i = 0; i < matches.length; i++) {
      let match = matches[i].info;

      let matchDiv = document.createElement("div");
      matchDiv.className = "match";

      let card = "";
      card += `<h2>${match.event.name}</h2>`;
      card += `<p><b>Match #:</b> ${match.event.match_number}</p>`;
      card += `<p><b>Venue:</b> ${match.venue}</p>`;
      card += `<p><b>Date:</b> ${match.dates}</p>`;
      card += `<p><b>Toss:</b> ${match.toss.winner} chose to ${match.toss.decision}</p>`;
      card += `<p><b>Result:</b> ${match.outcome.result}</p>`;
      card +=  `<p><b>Players:</b> ${match.players.Australia} ${match.players.Pakistan} ${match.players["New Zealand"]}}</p>`
      card += `<p class="teams">${match.teams[0]} vs ${match.teams[1]}</p>`;


      matchDiv.innerHTML = card;
      container.appendChild(matchDiv);

      
    }


   