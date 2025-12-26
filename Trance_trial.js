//$: s("[bd] *4").bank("tr909").dec(.4)._scope()
$drum: s("[sbd hh*2]*4").gain("1.2")._scope()

// Kick, snare, hats from the 808 bank
//$: s("bd*4").bank("RolandTR808").gain(0.9)

//$: s("sawtooth")
//$: s("supersaw")
//$: s("square")
//$: s("pulse")
//$: s("synth")

// MELODY
$bassmelody: n(irand(7).sub(7).seg(8)).scale("c:minor").s("supersaw")
//$chords: chord("<Cm Cm7 EbM7 AbM7>").voicing().s("piano").gain("0.8")
$chords: chord("<Cm Cm7 EbM7 AbM7>").voicing().s("square").gain("0.5")
.fm(slider(0,0,8))

$melody: n(irand(10).sub(-7).seg(16)).scale("c:minor").s("sawtooth")




