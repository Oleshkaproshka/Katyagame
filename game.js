const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const TILE = 16;

// ========================================
// РАЗМЕР КАРТЫ
// ========================================

const MAP_WIDTH = 20;
const MAP_HEIGHT = 20;

canvas.width = MAP_WIDTH * TILE;
canvas.height = MAP_HEIGHT * TILE;

ctx.imageSmoothingEnabled = false;


// ========================================
// TILESET
// ========================================

const tileset = new Image();
tileset.src = "assets/tileset.png";


// ========================================
// ПЕРСОНАЖ
// ========================================

let playerX = 10;
let playerY = 17;


// ========================================
// ПОЛУЧИТЬ КООРДИНАТЫ ТАЙЛА
// ========================================

function getTile(number) {

    // tileset = 320×128
    // 20 тайлов в каждой строке

    const columns = 20;

    return {
        x: number % columns,
        y: Math.floor(number / columns)
    };
}


// ========================================
// НАРИСОВАТЬ ТАЙЛ
// ========================================

function drawTile(number, x, y) {

    const tile = getTile(number);

    ctx.drawImage(
        tileset,

        tile.x * TILE,
        tile.y * TILE,
        TILE,
        TILE,

        x * TILE,
        y * TILE,
        TILE,
        TILE
    );
}


// ========================================
// ТРАВА
// ========================================

function drawGrass() {

    for (let y = 0; y < MAP_HEIGHT; y++) {

        for (let x = 0; x < MAP_WIDTH; x++) {

            drawTile(0, x, y);

        }
    }
}


// ========================================
// ОБЫЧНОЕ ДЕРЕВО 2×2
// ========================================

function drawTree(x, y) {

    drawTile(96, x, y);
    drawTile(97, x + 1, y);

    drawTile(116, x, y + 1);
    drawTile(117, x + 1, y + 1);
}


// ========================================
// БОЛЬШОЕ ДЕРЕВО 2×3
// ========================================

function drawBigTree(x, y) {

    drawTile(98, x, y);
    drawTile(99, x + 1, y);

    drawTile(118, x, y + 1);
    drawTile(119, x + 1, y + 1);

    drawTile(138, x, y + 2);
    drawTile(139, x + 1, y + 2);
}


// ========================================
// ЦВЕТЫ 2×2
// ========================================

function drawFlowers(x, y) {

    drawTile(40, x, y);
    drawTile(41, x + 1, y);

    drawTile(60, x, y + 1);
    drawTile(61, x + 1, y + 1);
}


// ========================================
// ОБЫЧНЫЙ КУСТ
// ========================================

function drawBush(x, y) {

    drawTile(154, x, y);
}


// ========================================
// КУСТ С ЯГОДАМИ
// ========================================

function drawBerryBush(x, y) {

    drawTile(153, x, y);
}


// ========================================
// БОЛЬШАЯ ТРАВА
// ========================================

function drawTallGrass(x, y) {

    drawTile(155, x, y);
}


// ========================================
// ФОНАРЬ
// ========================================

function drawLamp(x, y) {

    drawTile(137, x, y);
    drawTile(157, x, y + 1);
}


// ========================================
// ДОМ
// ========================================

function drawHouse(x, y) {

    // КРЫША

    drawTile(124, x, y + 1);
    drawTile(125, x + 1, y + 1);
    drawTile(126, x + 2, y + 1);
    drawTile(127, x + 3, y + 1);

    drawTile(144, x, y + 2);
    drawTile(145, x + 1, y + 2);
    drawTile(146, x + 2, y + 2);
    drawTile(147, x + 3, y + 2);


    // СТЕНЫ

    drawTile(84, x, y + 2);
    drawTile(85, x + 1, y + 2);
    drawTile(86, x + 2, y + 2);
    drawTile(87, x + 3, y + 2);

    drawTile(104, x, y + 3);
    drawTile(105, x + 1, y + 3);
    drawTile(106, x + 2, y + 3);
    drawTile(107, x + 3, y + 3);


    // ДВЕРЬ

    drawTile(108, x + 1, y + 3);
}


// ========================================
// ДОРОЖКА
// ========================================

function drawPath() {

    // Вертикальная дорожка

    for (let y = 8; y < MAP_HEIGHT; y++) {

        drawTile(23, 10, y);

    }


    // Площадка перед домом

    for (let x = 8; x <= 11; x++) {

        drawTile(23, x, 8);

    }
}


// ========================================
// КАРТА
// ========================================

function drawMap() {

    // ОСНОВА

    drawGrass();


    // ДОМ

    drawHouse(8, 4);


    // ДОРОЖКА

    drawPath();


    // БОЛЬШИЕ ДЕРЕВЬЯ

    drawBigTree(0, 0);
    drawBigTree(17, 0);

    drawBigTree(0, 17);
    drawBigTree(17, 17);


    // ОБЫЧНЫЕ ДЕРЕВЬЯ

    drawTree(4, 1);
    drawTree(14, 1);

    drawTree(2, 13);
    drawTree(15, 13);


    // ЦВЕТЫ

    drawFlowers(2, 7);
    drawFlowers(14, 7);

    drawFlowers(4, 15);
    drawFlowers(13, 17);


    // КУСТЫ

    drawBush(2, 10);
    drawBush(15, 10);


    // ЯГОДНЫЕ КУСТЫ

    drawBerryBush(5, 17);
    drawBerryBush(14, 4);


    // БОЛЬШАЯ ТРАВА

    drawTallGrass(6, 11);
    drawTallGrass(13, 12);


    // ФОНАРИ

    drawLamp(7, 8);
    drawLamp(12, 8);
}


// ========================================
// ПЕРСОНАЖ
// ========================================

function drawPlayer() {

    ctx.fillStyle = "#ff4d6d";

    ctx.fillRect(
        playerX * TILE,
        playerY * TILE,
        TILE,
        TILE
    );
}


// ========================================
// ОТРИСОВКА ИГРЫ
// ========================================

function drawGame() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    drawMap();
    drawPlayer();
}


// ========================================
// ДВИЖЕНИЕ
// ========================================

function move(direction) {

    let newX = playerX;
    let newY = playerY;


    if (direction === "ArrowUp") {
        newY--;
    }

    if (direction === "ArrowDown") {
        newY++;
    }

    if (direction === "ArrowLeft") {
        newX--;
    }

    if (direction === "ArrowRight") {
        newX++;
    }


    // Границы карты

    if (
        newX < 0 ||
        newX >= MAP_WIDTH ||
        newY < 0 ||
        newY >= MAP_HEIGHT
    ) {

        return;

    }


    playerX = newX;
    playerY = newY;

    drawGame();
}


// ========================================
// КЛАВИАТУРА
// ========================================

document.addEventListener("keydown", function(event) {

    if (
        event.key === "ArrowUp" ||
        event.key === "ArrowDown" ||
        event.key === "ArrowLeft" ||
        event.key === "ArrowRight"
    ) {

        event.preventDefault();

        move(event.key);

    }

});


// ========================================
// КНОПКИ ТЕЛЕФОНА
// ========================================

document
    .querySelectorAll("#controls button")
    .forEach(function(button) {

        const direction = button.dataset.key;


        button.addEventListener(
            "touchstart",
            function(event) {

                event.preventDefault();

                move(direction);

            }
        );


        button.addEventListener(
            "mousedown",
            function(event) {

                event.preventDefault();

                move(direction);

            }
        );

    });


// ========================================
// ЗАПУСК
// ========================================

tileset.onload = function() {

    drawGame();

};