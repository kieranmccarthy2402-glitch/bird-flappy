tiles.setCurrentTilemap(tilemap`level1`)
let mySprite = sprites.create(assets.image`Tube`, SpriteKind.Player)
scene.cameraFollowSprite(mySprite)
mySprite.setPosition(50, 86)
controller.moveSprite(mySprite)
mySprite.ay = 60
mySprite.setFlag(SpriteFlag.DestroyOnWall, true)
