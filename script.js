document.getElementById("searchform").addEventListener("submit", async function(e) {
    e.preventDefault();

    const searchInput = document.getElementById("searchInput").value.toLowerCase();
    const resultDiv = document.getElementById("result");

    if (!searchInput) {
        resultDiv.innerHTML = "<p>Please enter a Pokémon name.</p>";
        return;
    }

    try {
        
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${searchInput}`);
        if (!res.ok) {
            resultDiv.innerHTML = "<p> Pokémon not found. Try again.</p>";
            return;
        }
        const data = await res.json();

        
        const speciesRes = await fetch(data.species.url);
        const speciesData = await speciesRes.json();

        
        const flavor = speciesData.flavor_text_entries.find(
            entry => entry.language.name === "en"
        ).flavor_text.replace(/\f/g, " "); 

        resultDiv.innerHTML = `
            <h2>${data.name.toUpperCase()} (ID: ${data.id})</h2>
            <img src="${data.sprites.front_default}" alt="${data.name}">
            <p><strong>Type:</strong> ${data.types.map(t => t.type.name).join(", ")}</p>
            <p><strong>Abilities:</strong> ${data.abilities.map(a => a.ability.name).join(", ")}</p>
            <p><strong>Base Experience:</strong> ${data.base_experience}</p>
            <p><strong>Height:</strong> ${data.height} | <strong>Weight:</strong> ${data.weight}</p>
            <p><strong>Description:</strong> ${flavor}</p>
        `;
    } catch (error) {
        resultDiv.innerHTML = "<p> Error fetching data.</p>";
        console.error(error);
    }
});

