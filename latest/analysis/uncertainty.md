# Magnitude uncertainty

Apertura evaluates measurement uncertainty using two complementary sources of information: the observed repeatability of stellar magnitudes and the random noise predicted from the detector and comparison ensemble. Apertura chooses the measurement uncertainty (MERR) from these estimates according to the observation mode and the exposures contributing to the measurement. Systematic contributions are considered separately.

For practical examples, see [Understanding the result](<https://h1ckstead.github.io/apertura/latest/analysis/understanding-the-result.html#how-apertura-calculates-magnitude-uncertainty>).

## Sample standard deviation

When a star's brightness is not expected to change appreciably, repeated measurements reveal how much its measured magnitudes vary under the observing conditions. In a time series, the primary check can provide a repeatability estimate without treating real changes in the target's brightness as measurement noise.

The sample standard deviation of `n` magnitudes is:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <mi>s</mi><mo>=</mo><msqrt><mfrac><mrow><munderover><mo>∑</mo><mrow><mi>t</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msup><mrow><mo>(</mo><msub><mi>m</mi><mi>t</mi></msub><mo>−</mo><mover><mi>m</mi><mo>¯</mo></mover><mo>)</mo></mrow><mn>2</mn></msup></mrow><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></mfrac></msqrt> </math>

This **sample** standard deviation is calculated only from the exposures contributing to the point. Apertura does **not** divide it by the square root of the frame count to obtain MERR; the standard error of the mean is retained separately as a diagnostic.

## Estimating formal uncertainty

Formal uncertainty describes how much random measurement noise the detector and comparison ensemble are expected to contribute. A brighter, less noisy star generally has a smaller formal uncertainty; a noisier reference ensemble contributes additional uncertainty to the target magnitude.

Apertura estimates formal uncertainty separately for each exposure, using the target and its selected comparisons. It also propagates that estimate when several exposures are combined into one measurement. This is the fallback MERR method when a repeatability estimate is unavailable.[^/apertura/latest/analysis/uncertainty.html#aavso-formal] It does not capture every systematic effect or guarantee that the star was measured correctly.

### Instrumental magnitude uncertainty

Apertura converts a star's signal-to-noise ratio (SNR) into an approximate instrumental magnitude uncertainty:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>σ</mi><mi>inst</mi></msub><mo>=</mo><mfrac><mn>1.0857362</mn><mi>SNR</mi></mfrac> </math>

### Uncertainty contributed by the comparison ensemble

The reference zero-point uncertainty depends on how many selected comparisons have valid formal uncertainty estimates in that exposure. For **Ensemble Median**, Apertura uses exact propagation for one or two comparisons and an approximation for larger ensembles.

With **one comparison**, the reference uncertainty equals that star's instrumental magnitude uncertainty.

With **two comparisons**, their median equals their arithmetic mean. Assuming independent measurement errors, Apertura calculates:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>σ</mi><mi>ref</mi></msub><mo>=</mo><mfrac>   <msqrt><msubsup><mi>σ</mi><mn>1</mn><mn>2</mn></msubsup><mo>+</mo><msubsup><mi>σ</mi><mn>2</mn><mn>2</mn></msubsup></msqrt><mn>2</mn></mfrac> </math>

For **three or more comparisons**, Apertura uses the large-sample median approximation, where `k` is the number of comparisons with valid formal uncertainties:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>σ</mi><mi>ref</mi></msub><mo>≈</mo>   <mfrac><mrow><mn>1.253314</mn><mo>×</mo><mi>median</mi><mo>(</mo><msub><mi>σ</mi><mi>i</mi></msub><mo>)</mo></mrow><msqrt><mi>k</mi></msqrt></mfrac> </math>

The latter expression is approximate, especially for small ensembles or comparisons with substantially different uncertainties. If none of the comparisons has a usable formal uncertainty, the reference uncertainty cannot be estimated by this method.

For the **Iteratively Weighted Ensemble Method**, with the fitted comparison weights treated as fixed, the reference variance is:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msubsup><mi>σ</mi><mrow><mi>ref</mi><mo>,</mo><mi>t</mi></mrow><mn>2</mn></msubsup><mo>=</mo>   <munder><mo>∑</mo><mi>i</mi></munder><msubsup><mi>w</mi><mi>i</mi><mn>2</mn></msubsup><msubsup><mi>σ</mi><mrow><mi>i</mi><mo>,</mo><mi>t</mi></mrow><mn>2</mn></msubsup> </math>

### Uncertainty of an individual magnitude

Assuming independent target and comparison measurement errors, the total formal uncertainty of a target magnitude in one exposure is:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>σ</mi><mi>formal</mi></msub><mo>=</mo><msqrt><msubsup><mi>σ</mi><mi>target</mi><mn>2</mn></msubsup><mo>+</mo><msubsup><mi>σ</mi><mi>ref</mi><mn>2</mn></msubsup></msqrt> </math>

The formal model assumes the fitted iterative weights are fixed. It does not propagate their fitting uncertainty or correlations between catalogue magnitudes.

## Calibrating formal uncertainty with check stars

Apertura compares the observed check-star residual scatter with the scatter predicted by the detector model. This produces a **check-based inflation factor** with a minimum of one. It can increase the formal uncertainty but cannot shrink it. The factor is estimated from available check measurements across the session; it does **not** require three exposures in every time-series measurement. Because the same factor applies across the session, it does not change the relative exposure weights within a measurement. It is not applied a second time to an already valid empirical MERR.

For each check star with at least three valid residuals and positive formal uncertainties, Apertura normalizes its median-centred residuals by the formal uncertainty of that check (including the comparison ensemble):

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>z</mi><mrow><mi>j</mi><mrow><mo>,</mo><mi>t</mi></mrow></mrow></msub><mo>=</mo><mfrac><mrow><msub><mi>r</mi><mrow><mi>j</mi><mrow><mo>,</mo><mi>t</mi></mrow></mrow></msub><mo>−</mo><mrow><mi>median</mi><mrow><mo>(</mo><msub><mi>r</mi><mi>j</mi></msub><mo>)</mo></mrow></mrow></mrow><msub><mi>σ</mi><mrow><mtext>check, formal</mtext><mrow><mo>,</mo><mi>j</mi></mrow><mrow><mo>,</mo><mi>t</mi></mrow></mrow></msub></mfrac> </math>

For each check, Apertura estimates the scatter of the normalized residuals using the median absolute deviation (MAD). This gives a robust measure of how much the observed scatter differs from the noise prediction:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>c</mi><mi>j</mi></msub><mo>=</mo><mn>1.4826</mn><mo>×</mo><mrow><mi>median</mi><mrow><mo>(</mo><mrow><mo>|</mo><mrow><msub><mi>z</mi><mrow><mi>j</mi><mrow><mo>,</mo><mi>t</mi></mrow></mrow></msub><mo>−</mo><mrow><mi>median</mi><mrow><mo>(</mo><msub><mi>z</mi><mi>j</mi></msub><mo>)</mo></mrow></mrow></mrow><mo>|</mo></mrow><mo>)</mo></mrow></mrow> </math>

Apertura takes the median of the finite positive check scale factors and applies a lower bound of one:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <mi>I</mi><mo>=</mo><mrow><mi>max</mi><mrow><mo>(</mo><mrow><mn>1</mn><mo>,</mo><mrow><mi>median</mi><mrow><mo>(</mo><msub><mi>c</mi><mi>j</mi></msub><mo>)</mo></mrow></mrow></mrow><mo>)</mo></mrow></mrow><mo>;</mo><msub><mi>a</mi><mi>t</mi></msub><mo>=</mo><mi>I</mi><msub><mi>σ</mi><mrow><mtext>formal</mtext><mrow><mo>,</mo><mi>t</mi></mrow></mrow></msub> </math>

If no check provides a usable scale, `I = 1`. The adjusted formal uncertainty `aₜ` is used when combining exposures and as the formal MERR fallback.

## Uncertainty of combined measurements

For a measurement combining several exposures with positive adjusted formal uncertainties `aₜ`, the combined adjusted formal uncertainty is:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>σ</mi><mrow><mi>bin</mi><mo>,</mo><mi>adjusted</mi></mrow></msub><mo>=</mo><msqrt><mfrac><mn>1</mn><mrow><munder><mo>∑</mo><mi>t</mi></munder><msub><mi>u</mi><mi>t</mi></msub></mrow></mfrac></msqrt> </math>

Here `uₜ = 1/aₜ²` is the inverse-variance weight of exposure `t`. The same weighting rule is described in [Differential photometry](<https://h1ckstead.github.io/apertura/latest/analysis/differential-photometry.html#combining-exposure-magnitudes>). This adjusted formal estimate is a MERR fallback; it does not replace valid empirical scatter.

## Choosing the uncertainty estimate

In single-observation mode, Apertura uses the sample standard deviation of the target magnitudes when at least three exposures contribute to the measurement. This assumes the target does not change appreciably over those exposures. In time-series mode it uses the sample standard deviation of the primary check on the same contributing exposures when at least three check measurements are available and the check's median magnitude is within 2.0 mag of the target magnitude. It does not substitute another check if the primary check cannot provide a suitable estimate.

When a repeatability estimate is unavailable, Apertura uses the formal estimate, calibrated with independent checks when suitable evidence is available. If neither estimate is available, MERR cannot be calculated. A valid empirical estimate takes precedence over the formal estimate, even when the latter is larger.

## Systematic contributions

MERR describes random measurement uncertainty. The formal model does not account for all possible systematic effects, such as shared catalogue-scale offsets or colour-related TG–V differences. Apertura records the uncertainty of an applied blend correction separately and assesses it during [interpretation](<https://h1ckstead.github.io/apertura/latest/analysis/scientific-interpretation.html#review-criteria>).

For guidance on interpreting systematic effects and measurement uncertainty, see [Understanding the result](<https://h1ckstead.github.io/apertura/latest/analysis/understanding-the-result.html#other-uncertainty-evidence>).

[^/apertura/latest/analysis/uncertainty.html#aavso-formal]: Price, A., *AAVSO Guide to Photometric Uncertainty* (CHOICE supplementary material), Technique 4, "CCD Equation," and Technique 5, "1/SNR," pp. 15–16. [PDF](<https://cdn.aavso.org/archive/sites/default/files/publications/Uncertainty-V9.pdf>)
