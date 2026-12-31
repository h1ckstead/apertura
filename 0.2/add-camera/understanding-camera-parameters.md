# Understanding camera parameters

## Linearity and clipping

A camera's response is linear when the recorded signal is proportional to the amount of light received. Under constant illumination, doubling the exposure time should double the signal above the black level. As the recorded signal approaches saturation, the detector may begin to depart from its linear response. Eventually, increasing the exposure no longer increases the recorded value. This is known as clipping.

[![Camera response](<https://h1ckstead.github.io/apertura/latest/assets/images/camera-response-dark.svg#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/camera-response-dark.svg>) [![Camera response](<https://h1ckstead.github.io/apertura/latest/assets/images/camera-response-light.svg#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/camera-response-light.svg>)

For example, if your camera has a linearity limit of 13,000 RAW ADU and a clipping limit of 15,400 RAW ADU, a star with a peak value of 14,500 ADU is not clipped, but it is already outside the range your camera was verified to measure linearly.

> [!TIP]
>
> **Using the limits during observations**
>
> When taking photometric observations, make sure the entire ensemble — the target, comparison and check stars — stay within the camera's linear response range.

> [!NOTE]
>
> **What if my camera stays linear almost up to clipping?**
>
> Many DSLR and mirrorless cameras remain nearly linear until they reach clipping, so your measured response may look quite different from the illustrative plot above, with an abrupt transition from a straight line to a plateau rather than a gradual curve. This is normal and does not indicate a problem with your measurements.
>
> In this case, Apertura uses the last verified-linear, non-clipped measurement as the linearity limit. However, even if your camera remains linear almost up to clipping, it is advisable to leave some margin when taking photometric observations. The AAVSO recommends keeping peak pixel values below 75% of the camera's maximum value to allow for changes in seeing and atmospheric transparency.[^/apertura/latest/add-camera/understanding-camera-parameters.html#aavso-dslr] When the RAW bit depth is known, another option is to use **75% of ADC maximum** as linearity limit instead of 75% of clipping.

### How linearity and clipping are measured

Apertura fits a straight line to your black-subtracted measurements between 5% and 95% of measured clipping, following the EMVA 1288 standard.[^/apertura/latest/add-camera/understanding-camera-parameters.html#emva] Each level is weighted by its brightness, so faint levels count as much as bright ones. Apertura then checks how far each measurement sits from the line. The linearity limit is the last measurement within **±2%** of the line, before the first one that's further off or clipped. A 2% error in signal is about 0.02 mag. Clipping is determined independently by measuring when the recorded RAW values reach the sensor white level or stop increasing with longer exposures.

> [!NOTE]
>
> **Details: response and linearity**
>
> Let `yₜ` be the black-subtracted signal in ADU at exposure duration `t`. Apertura fits a straight line to the consecutive, non-clipped exposure levels between 5% and 95% of the median black-subtracted clipping signal:[^/apertura/latest/add-camera/understanding-camera-parameters.html#emva]
>
> <math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>ŷ</mi><mi>t</mi></msub><mo>=</mo><mi>a</mi><mi>t</mi><mo>+</mo><mi>b</mi> </math>
>
> It finds `a` and `b` by minimising the weighted squared residuals:
>
> <math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <mrow><mi>min</mi><mrow><mo>(</mo><mrow><mi>a</mi><mo>,</mo><mi>b</mi></mrow><mo>)</mo></mrow></mrow><munder><mo>∑</mo><mi>t</mi></munder><mfrac><msup><mrow><mo>(</mo><msub><mi>y</mi><mi>t</mi></msub><mo>−</mo><mi>a</mi><mi>t</mi><mo>−</mo><mi>b</mi><mo>)</mo></mrow><mn>2</mn></msup><msup><msub><mi>y</mi><mi>t</mi></msub><mn>2</mn></msup></mfrac> </math>
>
> The signed deviation from that line, in percent, is:
>
> <math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>δ</mi><mi>t</mi></msub><mo>=</mo><mn>100</mn><mfrac><mrow><msub><mi>y</mi><mi>t</mi></msub><mo>−</mo><msub><mi>ŷ</mi><mi>t</mi></msub></mrow><msub><mi>ŷ</mi><mi>t</mi></msub></mfrac> </math>
>
> Starting at the first fitted level with |δ| ≤ 2%, Apertura follows the measurements until the first deviation beyond 2% or the onset of clipping. The last accepted level's measured RAW ADU is the linearity limit.
>
> Clipping is identified at the first measured RAW level at or above 99.5% of the sensor white level. If this evidence is unavailable, the final three or more increasing exposure durations must form a positive plateau whose signal range is at most 0.5% of its median and whose minimum is within 0.5% of the maximum recorded signal. The lowest RAW signal on that plateau is used as the clipping limit.
>
> The linearity error is the mean absolute percentage deviation over the fitted levels. For comparison, Apertura also fits the same levels with the intercept fixed at zero. Both fits use exposure time as a stand-in for the amount of light, which holds under constant illumination.

## Gain and read noise

**Gain** describes the relationship between the number of electrons collected by a pixel and the digital value recorded by the camera. It is expressed in electrons per ADU (e⁻/ADU). For example, with a gain of 2 e⁻/ADU, a signal of 1,000 ADU above the black level corresponds to approximately 2,000 electrons.

**Read noise** is the electronic noise introduced when the camera reads and digitises the collected signal. It is expressed in electrons (e⁻). Both properties depend on the camera's ISO setting and are used to calculate the signal-to-noise ratio and measurement uncertainty.

### How gain and read noise are measured

Apertura measures gain using repeated response and bias frames, relying on the relationship between the recorded signal and photon shot noise. When a series of exposure levels is supplied, Apertura uses the photon-transfer method to determine gain from the relationship between signal and shot-noise variance. Gain can also be calculated from repeated frames at a single exposure level.

Read noise is measured from the variation between repeated bias frames and converted to electrons using the gain for the corresponding ISO and green mode.

> [!NOTE]
>
> **Details: temporal variance**
>
> Let `Xⱼ,ₖ` be the black-subtracted value in ADU at pixel `j` in repeat `k`. For two repeats of the same exposure, Apertura calculates the single-frame variance from the spatial sample variance of their difference:
>
> <math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <mi>v</mi><mo>=</mo><mfrac><mrow><mi>Var</mi><mrow><mo>(</mo><mrow><msub><mi>X</mi><mrow><mi>j</mi><mrow><mo>,</mo><mn>1</mn></mrow></mrow></msub><mo>−</mo><msub><mi>X</mi><mrow><mi>j</mi><mrow><mo>,</mo><mn>2</mn></mrow></mrow></msub></mrow><mo>)</mo></mrow></mrow><mn>2</mn></mfrac> </math>
>
> For three or more repeats, it first calculates the temporal sample variance at each retained pixel and then averages these variances:
>
> <math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>v</mi><mi>j</mi></msub><mo>=</mo><mfrac><mn>1</mn><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></mfrac><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msup><mrow><mo>(</mo><msub><mi>X</mi><mrow><mi>j</mi><mrow><mo>,</mo><mi>k</mi></mrow></mrow></msub><mo>−</mo><msub><mover><mi>X</mi><mo>¯</mo></mover><mi>j</mi></msub><mo>)</mo></mrow><mn>2</mn></msup><mo>;</mo><mi>v</mi><mo>=</mo><mfrac><mn>1</mn><mi>N</mi></mfrac><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>N</mi></munderover><msub><mi>v</mi><mi>j</mi></msub> </math>
>
> Here, `n` is the number of repeated frames and `N` is the number of retained pixels in the measurement region. Pixels with non-finite values or extreme temporal variance or mean values are excluded. Static spatial structure cancels in the temporal variance.

> [!NOTE]
>
> **Details: gain and read noise**
>
> For each eligible illuminated exposure level, Apertura subtracts the mean bias signal and bias variance from the illuminated-frame statistics:
>
> <math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <mi>S</mi><mo>=</mo><msub><mover><mi>X</mi><mo>¯</mo></mover><mtext>light</mtext></msub><mo>−</mo><msub><mover><mi>X</mi><mo>¯</mo></mover><mtext>bias</mtext></msub><mo>;</mo><msub><mi>v</mi><mtext>shot</mtext></msub><mo>=</mo><msub><mi>v</mi><mtext>light</mtext></msub><mo>−</mo><msub><mi>v</mi><mtext>bias</mtext></msub> </math>
>
> Both the resulting signal and shot-noise variance must be positive. When exactly one illuminated level is eligible and produces positive signal and shot variance, gain in electrons per ADU is:
>
> <math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <mi>G</mi><mo>=</mo><mfrac><mi>S</mi><msub><mi>v</mi><mtext>shot</mtext></msub></mfrac> </math>
>
> With a series providing at least three valid levels, Apertura robustly fits the photon-transfer relationship with a free intercept, excluding outlying levels using RANSAC. Gain is the inverse slope:
>
> <math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>v</mi><mtext>shot</mtext></msub><mo>=</mo><mi>a</mi><mi>S</mi><mo>+</mo><mi>b</mi><mo>;</mo><mi>G</mi><mo>=</mo><mfrac><mn>1</mn><mi>a</mi></mfrac> </math>
>
> Response samples must lie within the measured usable signal range. Sparse clipped pixels are masked in the illuminated and corresponding bias statistics; levels with more than 0.1% masked clipping are excluded.
>
> Read noise in electrons per pixel is the square root of the bias-frame variance multiplied by the measured (or existing same-mode) gain:
>
> <math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>R</mi><mtext>e</mtext></msub><mo>=</mo><mi>G</mi><msqrt><msub><mi>v</mi><mtext>bias</mtext></msub></msqrt> </math>

[![Camera profile showing ISO 100 detector values, RAW response and photon-transfer noise with 75% of clipping selected](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/camera-profile-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/camera-profile-dark.webp#only-dark>) [![Camera profile showing ISO 100 detector values, RAW response and photon-transfer noise with 75% of clipping selected](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/camera-profile-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/camera-profile-light.webp#only-light>)

In camera profile the **RAW response** plot shows how closely G1 and G2 follow the fitted lines, where the detector reaches clipping and which linearity limit is active for the selected ISO and green channel.

In the **Photon-transfer noise** plot, a steeper fitted line corresponds to a lower gain in e⁻/ADU. When gain is measured using a single exposure level, the plot shows the measured signal and variance without a fitted line.

## Dark current

Dark current is the accumulation of thermally generated electrons in the detector, even when no light reaches it. It is expressed in electrons per pixel per second (e⁻/pixel/s). Dark current contributes additional noise that increases with exposure time. It also depends on sensor temperature, which is particularly relevant for uncooled DSLR and mirrorless cameras.

Apertura stores one dark-current characterisation per camera and reuses it across ISO settings. You may wish to repeat the measurement if your observing temperatures change considerably. To help you judge this, Apertura shows the camera temperature recorded in your RAW frames.

### How dark current is measured

Apertura measures dark current from the increase in noise variance with exposure time in repeated dark frames. Gain for the ISO at which the dark frames were captured is used to convert the measured variance growth to electrons.

> [!NOTE]
>
> **Details: dark current**
>
> With at least three repeats at each of at least three exposure durations, Apertura robustly fits temporal dark-frame variance against exposure time, in ADU² per second. The effective dark current `D` in electrons per pixel per second is:
>
> <math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>v</mi><mtext>dark</mtext></msub><mo>=</mo><mi>a</mi><mi>t</mi><mo>+</mo><mi>b</mi><mo>;</mo><mi>D</mi><mo>=</mo><mi>a</mi><msup><mi>G</mi><mn>2</mn></msup> </math>
>
> Only a positive finite slope supported by at least three fitted levels is accepted. The gain used here belongs to the ISO and green mode of the dark frames.

[![Camera profile showing dark-current measurements for each green channel, the dark-current fit and dark-frame temperature](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/dc-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/dc-dark.webp#only-dark>) [![Camera profile showing dark-current measurements for each green channel, the dark-current fit and dark-frame temperature](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/dc-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/dc-light.webp#only-light>)

The **Dark-current fit** shows how the detector's noise variance increases with exposure time. For cameras with very low dark current, this increase may be difficult to distinguish from measurement scatter. Longer exposures and additional frames at each exposure level can help.

## G1, G2 and Combined green

Apertura characterises the two green channels of the Bayer filter array separately. Although both channels record green light, their detector properties may differ. For **Combined green**, Apertura measures gain, read noise and dark current from averaged pairs of G1 and G2 pixels.

For linearity and clipping, Apertura uses the lower of the two channel limits for each parameter. The same principle applies to the RAW white-level estimate. This prevents the better-performing channel from hiding an earlier linearity or clipping boundary in the other channel.

> [!NOTE]
>
> **Details: Combined green**
>
> Apertura averages the corresponding G1 and G2 pixel values in each Bayer block:
>
> <math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>X</mi><mtext>combined</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>X</mi><mtext>G1</mtext></msub><mo>+</mo><msub><mi>X</mi><mtext>G2</mtext></msub></mrow><mn>2</mn></mfrac> </math>

[^/apertura/latest/add-camera/understanding-camera-parameters.html#aavso-dslr]: AAVSO, *The AAVSO DSLR Observing Manual*, Version 1.4 (2016), §4.5.2, "Exposure time, saturation, and non-linearity," and Appendix A, "Maximum ADU value." [PDF](<https://aavso.org/wp-content/uploads/2026/07/DSLR-English-1.4.pdf>)

[^/apertura/latest/add-camera/understanding-camera-parameters.html#emva]: European Machine Vision Association, *EMVA Standard 1288, Release 4.0 Linear* (16 June 2021), §6.9, "Linearity." [PDF](<https://www.emva.org/wp-content/uploads/EMVA1288Linear_4.0Release.pdf>)
