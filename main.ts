/**
 * To Do List
 * 
 * -Create the player sprite
 * -Create enemy rocks
 * -Handle collisions with rocks
 * -Add collectible coins
 * -Set up the score and lives
 * -Add increasing difficulty
 * -Add new Power-Up feature
 */

/**
 * Create a new SpriteKind for PowerUps
 */
namespace SpriteKind {
    export const PowerUp = SpriteKind.create()
}

/**
 * Coin collection
 */
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (player3, coin) {
    coin.destroy(effects.hearts, 100)
    info.changeScoreBy(1)
})

/**
 * Rock collision
 */
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (p, e) {
    e.destroy(effects.disintegrate, 200)
    info.changeLifeBy(-1)
    pause(200)
    if (info.life() <= 0) {
        game.over(false, effects.melt)
    }
})

/**
 * PowerUp collision
 */
sprites.onOverlap(SpriteKind.Player, SpriteKind.PowerUp, function (player, powerup) {
    powerup.destroy(effects.smiles, 100)
    slowRocks(3000) // slow rocks for 3 seconds
})

/**
 * Game variables
 */
let rock: Sprite = null
let coin: Sprite = null
let fallSpeed = 40
let spawnTime = 800
let originalSpeeds: number[] = []

// Game setup
scene.setBackgroundColor(1)

// Create player sprite (inline image)
let playerSprite = sprites.create(img`
    . . . 2 2 2 2 . . .
    . . 2 4 4 4 4 2 . .
    . 2 4 5 5 5 5 4 2 .
    2 4 5 5 5 5 5 5 4 2
    2 4 5 5 5 5 5 5 4 2
    2 4 5 5 5 5 5 5 4 2
    . 2 4 5 5 5 5 4 2 .
    . . 2 4 4 4 4 2 . .
    . . . 2 2 2 2 . . .
`, SpriteKind.Player)
controller.moveSprite(playerSprite, 120, 0)
playerSprite.setFlag(SpriteFlag.StayInScreen, true)
playerSprite.y = 110
info.setLife(3)
info.setScore(0)

/**
 * Spawn coins (inline image)
 */
game.onUpdateInterval(2000, function () {
    coin = sprites.create(img`
        . . 5 5 5 . . 
        . 5 7 7 7 5 . 
        5 7 7 7 7 7 5 
        5 7 7 7 7 7 5 
        5 7 7 7 7 7 5 
        . 5 7 7 7 5 . 
        . . 5 5 5 . . 
    `, SpriteKind.Food)
    coin.x = randint(10, 150)
    coin.y = 0
    coin.vy = randint(30, 60)
    coin.setFlag(SpriteFlag.AutoDestroy, true)
})

/**
 * Spawn rocks (inline image)
 */
game.onUpdateInterval(spawnTime, function () {
    rock = sprites.create(img`
        . . 8 8 8 . . 
        . 8 9 9 9 8 . 
        8 9 9 9 9 9 8 
        8 9 9 9 9 9 8 
        8 9 9 9 9 9 8 
        . 8 9 9 9 8 . 
        . . 8 8 8 . . 
    `, SpriteKind.Enemy)
    rock.x = randint(10, 150)
    rock.y = 0
    rock.vy = randint(fallSpeed, fallSpeed + 40)
    rock.setFlag(SpriteFlag.AutoDestroy, true)
})

/**
 * Spawn power-ups (inline image)
 */
game.onUpdateInterval(15000, function () {
    let powerup = sprites.create(img`
        . . 2 2 2 . . 
        . 2 4 4 4 2 . 
        2 4 4 4 4 4 2 
        2 4 4 4 4 4 2 
        2 4 4 4 4 4 2 
        . 2 4 4 4 2 . 
        . . 2 2 2 . . 
    `, SpriteKind.PowerUp)
    powerup.x = randint(10, 150)
    powerup.y = 0
    powerup.vy = randint(30, 50)
    powerup.setFlag(SpriteFlag.AutoDestroy, true)
})

/**
 * Increasing difficulty
 */
game.onUpdateInterval(10000, function () {
    fallSpeed += 10
    if (spawnTime > 300) {
        spawnTime += -100
    }
})

/**
 * Slow all rocks temporarily
 */
function slowRocks(duration: number) {
    // Save original speeds
    let enemies = sprites.allOfKind(SpriteKind.Enemy)
    originalSpeeds = []
    for (let s of enemies) {
        originalSpeeds.push(s.vy)
        s.vy = Math.max(10, s.vy / 2) // slow down
    }

    // Restore speeds after duration
    pause(duration)
    for (let i = 0; i < enemies.length; i++) {
        if (i < originalSpeeds.length) {
            enemies[i].vy = originalSpeeds[i]
        }
    }
}
