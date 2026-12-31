# Reference star selection

## Automatic reference selection

After the imported measurements have passed technical screening, the reference apertures have been identified, and any approved target-blend correction has been applied, Apertura needs to decide which stars will support the magnitude calculation. It chooses comparison stars to establish the magnitude scale and check stars to assess the result independently. It also determines which exposures can be used with that selection.

These decisions are closely related. A star may be suitable in brightness and signal-to-noise ratio but missing from several exposures. Keeping it could mean discarding otherwise usable target measurements. Apertura considers these trade-offs together before calculating any magnitudes.

### Finding references of suitable brightness

A reference star of similar brightness to the target is more likely to provide a useful measurement under the same observing conditions. Apertura first considers stars within 1.0 mag of the target, then expands the range to 2.5 mag if necessary, and finally allows an unrestricted brightness range when a suitable ensemble cannot otherwise be retained. Each selected reference measurement must have SNR of at least 20.

These ranges are applied to observed rather than catalogue brightness. This matters when the target varies during the observation or when an approved blend correction changes its measured flux.

Apertura compares each candidate with the target using fluxes measured in the same exposure:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <mi>Δ</mi><mi>m</mi><mo>=</mo><mo>−</mo><mn>2.5</mn><msub><mi>log</mi><mn>10</mn></msub>   <mo>(</mo><mfrac><msub><mi>F</mi><mi>ref</mi></msub><msub><mi>F</mi><mi>target</mi></msub></mfrac><mo>)</mo> </math>

To obtain one representative brightness distance for each candidate, Apertura takes the median of the absolute differences across exposures where both stars have usable measurements:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>d</mi><mi>ref</mi></msub><mo>=</mo><msub><mi>median</mi><mi>t</mi></msub><mo>(</mo><mo>|</mo><msub><mi>Δm</mi><mi>t</mi></msub><mo>|</mo><mo>)</mo> </math>

Here, `Fref` is the candidate's net flux and `Ftarget` is the target's net flux, including an approved blend correction when applicable. Both must be finite and positive.

Taking the absolute difference before calculating the median prevents brighter and fainter measurements from cancelling one another. Apertura applies its brightness ranges to this distance. For practical examples and the AAVSO recommendations, see [Understanding the result](<https://h1ckstead.github.io/apertura/latest/analysis/understanding-the-result.html#finding-references-of-suitable-brightness>).

### Assigning comparisons and checks

Comparison stars establish the magnitude scale. Check stars are measured against that same scale, but none of them contributes to the comparison ensemble. This allows their measured behaviour to provide an independent assessment of the result.

Apertura requires at least one comparison and one distinct check. It prefers at least three comparisons when feasible, uses two when necessary and accepts a single comparison only if a larger suitable ensemble cannot be retained. It reserves up to three checks, favouring roughly three comparisons for every check when reference quality, role eligibility and shared exposure coverage permit.

The choice of checks is guided primarily by observed brightness similarity to the target, with colour, angular separation and catalogue V uncertainty also taken into account. Of the reserved checks, the one closest to the target in observed brightness becomes the primary check. It provides the repeatability estimate used for time-series measurement uncertainty when the conditions in [Magnitude uncertainty](<https://h1ckstead.github.io/apertura/latest/analysis/uncertainty.html>) are met. All checks remain independent and are evaluated when interpreting the results.

### Keeping a consistent set of stars and exposures

Changing the comparison ensemble between exposures can introduce a change in zero point that resembles real target variability. Apertura therefore selects stars and exposures together: every selected comparison and check must have a valid measurement in every retained frame.

Under the normal rule, this selection may discard **no more than 5% of the frames already valid for the target**, counted across the entire selected set of references. The budget is shared: it is not 5% per star.

The following example shows why the frame decision depends on the full set of selected references:

| Illustrative frame | 1 | 2 | 3 | 4 | 5 |
| --- | :---: | :---: | :---: | :---: | :---: |
| Comparison A | ✓ | ✓ | ✓ | ✓ | ✓ |
| Comparison B | ✓ | ✓ | **×** | ✓ | ✓ |
| Check A | ✓ | ✓ | ✓ | ✓ | ✓ |
| **All selected references available** | ✓ | ✓ | **×** | ✓ | ✓ |

If these were five exposures within a longer observation, retaining all three stars would require removing frame 3. Apertura can do so only if that frame fits within the **total** loss budget. If the entire observation consisted of just these five frames, the normal 5% budget would permit **no** discarded frames, so Apertura would need to choose a different reference set unless the minimum-configuration exception applied.

#### Selecting the common frames

Let `N` be the number of frames with a valid target measurement before reference stars and exposures are selected. Apertura calculates the normal frame-loss budget and the minimum retained count as follows:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <mi>B</mi><mo>=</mo><mo>⌊</mo><mn>0.05</mn><mi>N</mi><mo>⌋</mo>   <mspace width="1em"></mspace><mo>;</mo><mspace width="1em"></mspace>   <msub><mi>N</mi><mi>retained</mi></msub><mo>≥</mo><mi>N</mi><mo>−</mo><mi>B</mi> </math>

The brackets indicate rounding down to the nearest whole frame. With **100** target-valid frames, the normal budget allows at most **5** frame losses. With **19** target-valid frames, it allows none.

Apertura compares the frames in which each candidate has a valid measurement to find the coverage shared by possible comparison and check stars. It removes and then reconsiders references in a consistent order, favouring the preferred comparison count and brightness range while retaining as many usable stars and frames as the rules permit. It checks whether a suitable comparison/check pair is available to avoid falling back unnecessarily to a single comparison.

Apertura makes these decisions from measurement validity, brightness and reference evidence. It does **not** choose a comparison set because it happens to produce the smoothest-looking target light curve. The same input produces the same selection, although the search does not guarantee the largest mathematically possible subset of stars.

#### When the field has too little shared coverage

Some observations cannot retain even the minimum combination of one comparison and one check within the normal budget. Apertura has a narrowly defined exception for such cases: **only when every eligible comparison/check pair would exceed the 5% limit**, it chooses the pair sharing the greatest number of valid frames. More references can then be added only if they require no additional frame loss.

This avoids rejecting an observation solely because its sparse reference coverage cannot meet the ordinary allocation rule. It does not relax the requirements for valid measurements or make changing reference membership from frame to frame acceptable.

Once this step is complete, Apertura fixes the selected comparisons, checks, and retained frames for the subsequent differential-photometry calculation.

## Manual reference selection

When comparison and check stars are assigned manually, Apertura does not apply the automatic brightness ranges, preferred reference counts or the 5% frame-loss budget.

The requirements for reference eligibility and measurement validity remain unchanged. An assigned reference that does not meet these requirements is excluded, and the reason is included in the photometry report. Apertura does not replace excluded references with automatically selected stars.

Apertura retains all eligible assigned references with usable measurements and selects the common frames in which the target and all these references have valid measurements. The analysis cannot proceed if no comparison, no independent check or no common valid frame remains.

The primary check is selected in the same way as during automatic selection. The calculation of magnitudes and their uncertainties also follows the same rules.
