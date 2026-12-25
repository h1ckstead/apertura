# Differential photometry

Once the comparison stars, check stars, and retained exposures have been selected, Apertura can calculate the target's magnitude. It uses the comparison stars to establish a magnitude scale for each exposure, then measures the target and check stars against that same scale.

For an introduction to the methods and passband, see [Understanding the result](<https://h1ckstead.github.io/apertura/latest/analysis/understanding-the-result.html>).

## From measured flux to magnitude

A star's instrumental magnitude depends on the recorded flux, which is affected by exposure time, observing conditions and the camera response. Comparison stars with known catalogue magnitudes allow Apertura to establish a common magnitude scale for that exposure.

For a measured star with positive net flux `F`, its calibrated magnitude is:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>m</mi><mi>cal</mi></msub><mo>=</mo><mo>−</mo><mn>2.5</mn><msub><mi>log</mi><mn>10</mn></msub><mo>(</mo><mi>F</mi><mo>)</mo><mo>+</mo><mi>Z</mi> </math>

Here, `Z` is the zero point for that exposure. Apertura uses the same zero point for the target and the independent checks. Anchoring the scale to catalogue Johnson V magnitudes does not transform the camera's green response into Johnson V: the result remains an untransformed green-channel (TG) measurement.

## Ensemble Median

Each comparison provides its own estimate of the zero point. For comparison `i` in exposure `t`, this estimate is calculated from its catalogue V magnitude and measured instrumental magnitude:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>Z</mi><mrow><mi>i</mi><mo>,</mo><mi>t</mi></mrow></msub><mo>=</mo><msub><mi>V</mi><mi>i</mi></msub><mo>+</mo><mn>2.5</mn><msub><mi>log</mi><mn>10</mn></msub><mo>(</mo><msub><mi>F</mi><mrow><mi>i</mi><mo>,</mo><mi>t</mi></mrow></msub><mo>)</mo> </math>

Individual zero points can differ because of measurement noise, catalogue uncertainties and differences in stellar colour. Apertura takes the median of the selected comparisons to reduce the influence of unusually high or low zero points:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>Z</mi><mi>t</mi></msub><mo>=</mo><msub><mi>median</mi><mi>i</mi></msub><mo>(</mo><msub><mi>Z</mi><mrow><mi>i</mi><mo>,</mo><mi>t</mi></mrow></msub><mo>)</mo> </math>

No comparison receives a larger statistical weight than another. If only one comparison is available, its individual zero point becomes the zero point for the exposure. The same selected ensemble contributes to every retained exposure; no further reference selection takes place during this calculation.

## Iteratively Weighted Ensemble Method

With a time series, repeated measurements provide information about how consistently each comparison behaves relative to the others. Apertura uses the iterative weighting procedure described by Broeg, Fernández and Neuhäuser (2005).[^/apertura/latest/analysis/differential-photometry.html#broeg-weighting] Stars with smaller differential scatter generally receive more weight than stars whose relative measurements are less consistent.

For each comparison `j`, the method calculates its differential instrumental magnitude against the weighted mean of the **other** comparisons:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>d</mi><mrow><mi>j</mi><mo>,</mo><mi>t</mi></mrow></msub><mo>=</mo><msub><mi>m</mi><mrow><mi>j</mi><mo>,</mo><mi>t</mi></mrow></msub><mo>−</mo>   <mfrac><mrow><munder><mo>∑</mo><mrow><mi>k</mi><mo>≠</mo><mi>j</mi></mrow></munder><msub><mi>w</mi><mi>k</mi></msub><msub><mi>m</mi><mrow><mi>k</mi><mo>,</mo><mi>t</mi></mrow></msub></mrow>   <mrow><munder><mo>∑</mo><mrow><mi>k</mi><mo>≠</mo><mi>j</mi></mrow></munder><msub><mi>w</mi><mi>k</mi></msub></mrow></mfrac> </math>

Let `sⱼ` be the sample standard deviation of those differential magnitudes across the retained exposures. The normalized weights are updated as:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>w</mi><mi>j</mi></msub><mo>=</mo><mfrac><msubsup><mi>s</mi><mi>j</mi><mrow><mo>−</mo><mn>2</mn></mrow></msubsup><mrow><munder><mo>∑</mo><mi>k</mi></munder><msubsup><mi>s</mi><mi>k</mi><mrow><mo>−</mo><mn>2</mn></mrow></msubsup></mrow></mfrac> </math>

Initial weights are proportional to the inverse squares of the comparisons' **mean instrumental magnitude uncertainties**. Apertura repeats the calculation until the largest change in any weight is below `10⁻⁵`, or until 1,000 iterations have been attempted.

When the weights converge, the catalogue-anchored zero point is:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>Z</mi><mi>t</mi></msub><mo>=</mo><munder><mo>∑</mo><mi>i</mi></munder><msub><mi>w</mi><mi>i</mi></msub><msub><mi>V</mi><mi>i</mi></msub>   <mo>−</mo><munder><mo>∑</mo><mi>i</mi></munder><msub><mi>w</mi><mi>i</mi></msub><msub><mi>m</mi><mrow><mi>i</mi><mo>,</mo><mi>t</mi></mrow></msub> </math>

Here, `Vᵢ` is a comparison's catalogue Johnson V magnitude and `mᵢ,ₜ` is its instrumental magnitude in exposure `t`. The final weights sum to one. The catalogue-V anchoring of the TG measurement is Apertura's adaptation of the published weighting procedure.

If the scatter across exposures is numerically singular or the weights do not converge, Apertura does not introduce an artificial minimum scatter to force a result. Instead, it uses Ensemble Median as described below.

## Method selection

Apertura uses Ensemble Median in single-observation mode, whether one exposure or several contribute to the measurement. In time-series mode it first attempts the Iteratively Weighted Ensemble Method, which requires at least three comparisons, three retained exposures, one independent check and a valid converged fit.

If these conditions are not met or the weighting fails, Apertura uses Ensemble Median instead. The comparison and check assignments remain fixed: changing the photometric method does not trigger another reference-selection pass.

## Combining exposure magnitudes

When several exposures contribute to one measurement, Apertura combines their calibrated magnitudes rather than stacking the images. This applies to both photometric methods. Exposures with smaller positive adjusted formal uncertainties receive greater weight because their magnitudes are expected to be more precise. If no usable formal weights are available, Apertura uses the arithmetic mean.

For contributing exposure magnitudes `mₜ` and positive adjusted formal uncertainties `aₜ`, the inverse-variance weighted magnitude of a time-series bin is:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>u</mi><mi>t</mi></msub><mo>=</mo><mfrac><mn>1</mn><msubsup><mi>a</mi><mi>t</mi><mn>2</mn></msubsup></mfrac>   <mspace width="1em"></mspace><mo>;</mo><mspace width="1em"></mspace>   <msub><mi>m</mi><mi>bin</mi></msub><mo>=</mo><mfrac><mrow><munder><mo>∑</mo><mi>t</mi></munder><msub><mi>u</mi><mi>t</mi></msub><msub><mi>m</mi><mi>t</mi></msub></mrow><mrow><munder><mo>∑</mo><mi>t</mi></munder><msub><mi>u</mi><mi>t</mi></msub></mrow></mfrac> </math>

The same weighting principle applies when multiple exposures are combined into a single observation. The uncertainty attached to the combined measurement (`MERR`) is calculated separately, as described in [Magnitude uncertainty](<https://h1ckstead.github.io/apertura/latest/analysis/uncertainty.html>).

[^/apertura/latest/analysis/differential-photometry.html#broeg-weighting]: Broeg, Ch., Fernández, M., and Neuhäuser, R. (2005). *A new algorithm for differential photometry: computing an optimum artificial comparison star.* *Astronomische Nachrichten*, 326 (2), 134–142. [DOI: 10.1002/asna.200410350](<https://doi.org/10.1002/asna.200410350>)
