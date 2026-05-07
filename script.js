        const robotContainer = document.getElementById("robot-container")
        const search = document.getElementById("search")

        const robots = [

        {
            name: "Henri",
            email: "henri@gmail.com",
            image: "https://robohash.org/henri?200x200"
        },

        {
            name: "Zion",
            email: "zion@gmail.com",
            image: "https://robohash.org/zion?200x200"
        },

        {
            name: "Amit",
            email: "amit@gmail.com",
            image: "https://robohash.org/amit?200x200"
        },

        {
            name: "Jockey",
            email: "jockey@gmail.com",
            image: "https://robohash.org/jockey?200x200" 
        },

        {
            name: "Bek",
            email: "bek@gmail.com",
            image: "https://robohash.org/bek?200x200"
        },

        {
            name: "Gabriala",
            email: "gabriala@gmail.com",
            image: "https://robohash.org/gabriala?200x200"
        },

        {
            name: "Maurice",
            email: "maurice@gmail.com",
            image: "https://robohash.org/maurice?200x200"
        },

        {
            name: "Aleksandra",
            email: "aleksandra@gmail.com",
            image: "https://robohash.org/aleksandra?200x200"
        },

        {
            name: "Aaron",
            email: "aaron@gmail.com",
            image: "https://robohash.org/aaron?200x200"
        },

        {
            name: "Naomie",
            email: "naomie@gmail.com",
            image: "https://robohash.org/naomie?200x200"
        },

        {
            name: "Givoanni",
            email: "givoanni@gmail.com",
            image: "https://robohash.org/givoanni?200x200"
        }

        ]

        robots.forEach(robot => {

        const card = document.createElement("div")

        card.classList.add("card")

        card.innerHTML = `
            <h2>${robot.name}</h2>
            <p>${robot.email}</p>
            <img src="${robot.image}" alt="${robot.name}">
        `

        robotContainer.appendChild(card)

        })

        search.addEventListener("input", () => {

        robotContainer.innerHTML = ""

        const filteredRobots = robots.filter(robot => {

            return robot.name
            .toLowerCase()
            .includes(search.value.toLowerCase())

        })

        filteredRobots.forEach(robot => {

            const card = document.createElement("div")

            card.classList.add("card")

            card.innerHTML = `
            <h2>${robot.name}</h2>
            <p>${robot.email}</p>
            `

            robotContainer.appendChild(card)

        })

        })