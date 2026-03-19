let clickCount = 0
let totalMix = 0
let isMixing = false
let strip: neopixel.Strip = null

strip = neopixel.create(DigitalPin.P0, 1, NeoPixelMode.RGB)

input.onPinPressed(TouchPin.P1, function () {
    isMixing = false
    clickCount += 1

    if (clickCount == 1) {

        strip.showColor(neopixel.hsl(120, 255, 40))
    } else if (clickCount == 2) {

        strip.showColor(neopixel.hsl(0, 255, 40))
    } else if (clickCount >= 3) {
        strip.showColor(neopixel.hsl(240, 255, 40))
    }
})

input.onPinPressed(TouchPin.P2, function () {
    if (totalMix > 0) {
        isMixing = true
        basic.showIcon(IconNames.Surprised)
        basic.pause(500)
        basic.clearScreen()
    }
})

basic.forever(function () {
    if (clickCount > 0) {
        basic.pause(600)
        if (clickCount == 1) {
            totalMix += 1
            basic.showString("R")
        } else if (clickCount == 2) {
            totalMix += 10
            basic.showString("G")
        } else if (clickCount >= 3) {
            totalMix += 100
            basic.showString("B")
        }
        clickCount = 0
        basic.pause(500)
        strip.clear()
        strip.show()
    }
})

basic.forever(function () {
    if (isMixing) {
        if (totalMix == 11) {
            strip.showColor(neopixel.hsl(280, 255, 40))
            basic.pause(300)
            strip.showColor(neopixel.hsl(280, 255, 10))
            basic.pause(300)
        } else if (totalMix == 101) {
            strip.showColor(neopixel.hsl(15, 255, 40))
            basic.pause(200)
            strip.showColor(neopixel.hsl(45, 255, 40))
            basic.pause(200)
        } else if (totalMix >= 111) {
            for (let h = 0; h < 255; h += 2) {
                strip.showColor(neopixel.hsl(h, 255, 50))
                basic.pause(10)
                if (!isMixing) break
            }
        } else {
            let currentHue = 0
            if (totalMix > 0 && totalMix < 10) {
                currentHue = 0
            } else if (totalMix >= 10 && totalMix < 100) {
                currentHue = 240
            } else if (totalMix >= 100) {
                currentHue = 120
            }

            strip.showColor(neopixel.hsl(currentHue, 255, 40))
            basic.pause(400)
            strip.showColor(neopixel.hsl(currentHue, 255, 15))
            basic.pause(400)
        }
    }
})

basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P1) && input.pinIsPressed(TouchPin.P2)) {
        totalMix = 0
        isMixing = false
        strip.clear()
        strip.show()
        basic.showIcon(IconNames.No)
        basic.pause(1000)
        basic.clearScreen()
    }
})