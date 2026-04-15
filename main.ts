let απόσταση = 0
basic.forever(function () {
    let φωτισμός = 0
    if (φωτισμός < 100) {
        απόσταση = sonar.ping(
        DigitalPin.P1,
        DigitalPin.P2,
        PingUnit.Centimeters
        )
        if (απόσταση < 6) {
            music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Dadadadum), music.PlaybackMode.UntilDone)
        } else {
            basic.clearScreen()
        }
    } else {
        basic.clearScreen()
    }
})
