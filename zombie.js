console.log("☠️Zombie Street Shoot☠️")

let player = {
    name:"Ruqia the surviver",
    health:100,
    currentweapon:"pistole",
    inventory: {
        knife:{ammo:Infinity, damage:10},
        pistole: {ammo:5, damage:20},
        shotgun:{ammo:2, damage:5},
        rifile:{ammo: 3, damage:35},
        axe:{ammo:Infinity, damage:15}
    
    }

};

let zombies = [
    {type:"walker", health:50},
    {type:"runner", health:70},
    {type:"brute", health:120}
];


let currentzombieindex=1;
let zombie=zombies[currentzombieindex];

console.log(`💀Zombie Encounter! ${zombie.type} with ${zombie.health} HP appears!`);
console.log(`🧍player: ${player.name}|health: ${player.health} | weapon: ${player.currentweapon}`);


let weapon = player.inventory[player.currentweapon];


if(weapon.ammo === 0)
{
    console.log(`.⚠️No ammo for ${player.currentweapon}! switching to knife.....`);
    player.currentweapon= "knife";
    weapon = player.inventory[player.currentweapon];
}




if(weapon.ammo> 0 || weapon.ammo ===Infinity)
{
    console.log(`.🔫Attacking with ${player.currentweapon}.....`);
    zombie.health-=weapon.damage;
    if (weapon.ammo!==Infinity)
    weapon.ammo--;
console.log(`.🔥Hit!zombie health is now ${zombie.health}`);
}



if(zombie.health> 0)
{
    let zombiedamage =Math.floor(Math.random()*15)+5;
    player.health-=zombiedamage;
    console.log(`🧟${zombie.type} attacks back! player health is now ${player.health}`);
}
else
{
console.log(`✅zombie defeated!`);
}


console.log("\nfinal status:");
console.log(`player _Health:${player.health}, Current Weapon: ${player.currentweapon}, Ammo left: ${weapon.ammo}`);
console.log(`Zombie _Type: ${zombie.type}, Health: ${zombie.health}`);