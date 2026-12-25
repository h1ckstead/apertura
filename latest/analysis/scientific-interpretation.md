# Photometry interpretation

After photometry is complete, Apertura evaluates the evidence supporting the measurements. Independent check stars help reveal discrepancies between observed and expected behaviour, while the target signal, aperture geometry and any blend correction provide further evidence about measurement reliability.

Apertura records measurement findings and recommends review when certain conditions are met. This does not change the measured magnitudes, their uncertainties or the selected comparison ensemble. For practical guidance on reading the report, see [Understanding the result](<https://h1ckstead.github.io/apertura/latest/analysis/understanding-the-result.html>).

## Check-star residuals

A check star is measured against the comparison ensemble without contributing to its zero point. Its residual shows how closely the measurement agrees with the catalogue scale.

For check star `j` in exposure `t`, the difference between its calibrated TG magnitude and its catalogue Johnson V magnitude is:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>r</mi><mrow><mi>j</mi><mo>,</mo><mi>t</mi></mrow></msub><mo>=</mo><msub><mi>m</mi><mrow><mi>cal</mi><mo>,</mo><mi>j</mi><mo>,</mo><mi>t</mi></mrow></msub><mo>−</mo><msub><mi>V</mi><mi>j</mi></msub> </math>

Here, `m` is the measured, catalogue-anchored TG magnitude and `V` is the catalogue value. This residual has **not** been corrected by a Johnson V colour transformation. It therefore may contain a colour-related offset as well as measurement differences.

Apertura retains check-star measurements and descriptive evidence, including scatter and temporal trends. These assessments do not change the comparison-star membership or the target's measured magnitude.

## Check-star noise statistic

For the **Iteratively Weighted Ensemble Method**[^/apertura/latest/analysis/scientific-interpretation.html#broeg-weighting], Apertura uses the saved comparison weights and a statistic that compares a check star's measured scatter with the scatter expected from its own noise and the uncertainty contributed by the weighted comparison ensemble. A larger value indicates more scatter relative to the predicted noise. It does not assign a probability or automatically classify the check star as variable.

Treating the fitted comparison weights as fixed, the predicted variance for an independent check measurement in exposure `t` is:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>v</mi><mi>t</mi></msub><mo>=</mo><msubsup><mi>σ</mi><mrow><mi>check</mi><mo>,</mo><mi>t</mi></mrow><mn>2</mn></msubsup>   <mo>+</mo><munder><mo>∑</mo><mi>i</mi></munder><msubsup><mi>w</mi><mi>i</mi><mn>2</mn></msubsup><msubsup><mi>σ</mi><mrow><mi>i</mi><mo>,</mo><mi>t</mi></mrow><mn>2</mn></msubsup> </math>

The first term is the check star's predicted noise variance; the second is the contribution from the comparison ensemble with fitted weights `wᵢ`.

The inverse-variance-weighted check mean and reduced chi-squared are:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <mover><mi>m</mi><mo>¯</mo></mover><mo>=</mo><mfrac><mrow><munder><mo>∑</mo><mi>t</mi></munder><msub><mi>m</mi><mi>t</mi></msub><mo>/</mo><msub><mi>v</mi><mi>t</mi></msub></mrow>   <mrow><munder><mo>∑</mo><mi>t</mi></munder><mn>1</mn><mo>/</mo><msub><mi>v</mi><mi>t</mi></msub></mrow></mfrac> </math> <math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msubsup><mi>χ</mi><mi>red</mi><mn>2</mn></msubsup><mo>=</mo><mfrac><mn>1</mn><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></mfrac>   <munder><mo>∑</mo><mi>t</mi></munder><mfrac><msup><mrow><mo>(</mo><msub><mi>m</mi><mi>t</mi></msub><mo>−</mo><mover><mi>m</mi><mo>¯</mo></mover><mo>)</mo></mrow><mn>2</mn></msup><msub><mi>v</mi><mi>t</mi></msub></mfrac> </math>

Under the independent-exposure model, this weighted-centering expression is mathematically equivalent to evaluating the covariance of the differences between measurements. It requires at least **two valid check exposures** and assumes the fitted comparison weights are fixed. The predicted ordinary sample scatter is the square root of the mean predicted frame variance.

## Colour model

When using Ensemble Median, Apertura estimates how much of a check star's measured TG–V offset may be explained by stellar colour. The model uses the final comparison ensemble and applies equally to single observations and time series for which Ensemble Median is used. It is an explanatory diagnostic; the photometric magnitudes remain unchanged.

### Fitting the colour coefficient

Let `xᵢ = (B−V)ᵢ` be comparison star `i`'s catalogue colour and `qᵢ,ₜ` its individual zero point in exposure `t`, as defined in [Differential photometry](<https://h1ckstead.github.io/apertura/latest/analysis/differential-photometry.html#ensemble-median>). Apertura fits a shared colour coefficient `C` and a separate intercept `Aₜ` for each retained exposure by least squares:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>q</mi><mrow><mi>i</mi><mo>,</mo><mi>t</mi></mrow></msub>   <mo>=</mo><msub><mi>A</mi><mi>t</mi></msub><mo>+</mo><mi>C</mi><msub><mi>x</mi><mi>i</mi></msub><mo>+</mo><msub><mi>ε</mi><mrow><mi>i</mi><mo>,</mo><mi>t</mi></mrow></msub> </math>

This uses the same fitting model as [target blend correction](<https://h1ckstead.github.io/apertura/latest/analysis/measurement-eligibility.html#checking-for-contamination-from-nearby-stars>), but serves a different purpose. Blend correction estimates contaminating flux before the ensemble is selected; here the fit uses the selected comparison stars to help explain check-star residuals. The check stars are not used in the fit, and no colour correction is applied to their magnitudes or the target magnitude.

The fit uses up to three rounds of outlier rejection for residuals more than four robust scatter estimates from the median residual (robust scatter is 1.4826 × median absolute deviation), followed by a final fit. Rejection at this stage affects the colour fit alone; every selected comparison remains in the photometric ensemble.

The surviving data must support an identifiable fit with at least **five comparisons** with known B−V, a colour span of at least **0.50 mag** and a residual RMS of **0.10 mag or less**. If the fit is unavailable, Apertura still calculates the Ensemble Median photometry and records why the colour estimate could not be calculated.

### Estimating the check-star colour contribution

For a check star `j` with catalogue colour `xⱼ`, Apertura calculates what the median zero point would be if every comparison had the check star's colour. The hypothetical zero points are:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msubsup><mi>q</mi><mrow><mi>i</mi><mo>,</mo><mi>t</mi></mrow><mo>′</mo></msubsup>   <mo>=</mo><msub><mi>q</mi><mrow><mi>i</mi><mo>,</mo><mi>t</mi></mrow></msub><mo>−</mo><mi>C</mi><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><msub><mi>x</mi><mi>j</mi></msub><mo>)</mo> </math>

The estimated colour contribution to the check's TG–V residual in exposure `t` is the difference between the two ensemble medians:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>δ</mi><mrow><mi>j</mi><mo>,</mo><mi>t</mi></mrow></msub>   <mo>=</mo><msub><mi>median</mi><mi>i</mi></msub><mo>(</mo><msub><mi>q</mi><mrow><mi>i</mi><mo>,</mo><mi>t</mi></mrow></msub><mo>)</mo>   <mo>−</mo><msub><mi>median</mi><mi>i</mi></msub><mo>(</mo><msubsup><mi>q</mi><mrow><mi>i</mi><mo>,</mo><mi>t</mi></mrow><mo>′</mo></msubsup><mo>)</mo> </math>

Subtracting this contribution from the observed check residual `rⱼ,ₜ` gives the unexplained remainder:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>e</mi><mrow><mi>j</mi><mo>,</mo><mi>t</mi></mrow></msub>   <mo>=</mo><msub><mi>r</mi><mrow><mi>j</mi><mo>,</mo><mi>t</mi></mrow></msub><mo>−</mo><msub><mi>δ</mi><mrow><mi>j</mi><mo>,</mo><mi>t</mi></mrow></msub> </math>

The report presents the arithmetic means of the observed offset, estimated colour contribution and unexplained remainder over the same valid check exposures. This calculation requires complete B−V information for the entire comparison ensemble and the individual check star. A check with missing catalogue information has no colour estimate.

The unexplained remainder is expressed in magnitudes without a statistical significance estimate. Apertura recommends review when the absolute mean TG–V offset of any check across exposures reaches **0.50 mag**, regardless of the estimated colour contribution.

## Review criteria

Apertura uses defined thresholds to distinguish findings that recommend review from those that provide context. These are Apertura's review criteria, not universal boundaries between valid and invalid photometry. A recommendation asks the observer to consider the evidence rather than automatically rejecting the measurement.

### Target signal and blend uncertainty

For a measurement combining multiple exposures, let `hₜ` be the normalized magnitude-combination weight of contributing exposure `t`, with Σhₜ = 1, and `σinst,ₜ` its target instrumental magnitude uncertainty. Apertura calculates the effective target SNR:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>SNR</mi><mtext>eff</mtext></msub><mo>=</mo><mfrac><mfrac><mn>2.5</mn><mrow><mi>ln</mi><mrow><mo>(</mo><mn>10</mn><mo>)</mo></mrow></mrow></mfrac><msqrt><mrow><munder><mo>∑</mo><mi>t</mi></munder><msup><mrow><mo>(</mo><msub><mi>h</mi><mi>t</mi></msub><msub><mi>σ</mi><mrow><mtext>inst</mtext><mrow><mo>,</mo><mi>t</mi></mrow></mrow></msub><mo>)</mo></mrow><mn>2</mn></msup></mrow></msqrt></mfrac> </math>

This describes the combined target signal. Apertura also calculates the median of the individual contributing exposure SNRs to assess whether the measurement is supported by sufficiently strong exposures.

For a corrected blend, the conservative upper bound on the magnitude uncertainty uses the same contribution weights:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>σ</mi><mtext>blend, upper</mtext></msub><mo>=</mo><munder><mo>∑</mo><mi>t</mi></munder><msub><mi>h</mi><mi>t</mi></msub><msub><mi>σ</mi><mrow><mtext>blend</mtext><mrow><mo>,</mo><mi>t</mi></mrow></mrow></msub> </math>

Missing correction uncertainty evidence for a contributing exposure also requires review. This upper bound allows for correlated systematic errors across exposures and is assessed separately from MERR.

### Findings that recommend review

When any of the following criteria is met, Apertura recommends reviewing the completed observation and assigns it the status `REVIEW_RECOMMENDED`:

| Evidence | Review threshold |
| --- | --- |
| Effective target SNR of any measurement | Below 10 |
| Median contributing target exposure SNR of any point | Below 5 |
| Sky background of any retained target, comparison or check measurement | At or below zero ADU/pixel |
| Target median roundness, compared with the median of reference-star median roundness values | Target below 0.50, references at least 0.75, and session median target SNR below 20 |
| Median target aperture radius divided by field FWHM | Positive and below 0.80 and session median target SNR below 20 |
| Absolute mean TG−V residual of any check star | At least 0.50 mag |
| Blend-correction uncertainty upper bound | At least 0.05 mag, or required uncertainty evidence unavailable |

The field FWHM is the median of the per-exposure median FWHM of the target and selected reference stars, using valid positive shape measurements. Low SNR below 20, isolated exposures with SNR below 5, unavailable SNR or shape evidence, and MERR of at least 0.10 mag are informational findings when no review criterion is met. Apertura retains these findings alongside the computed result.

[^/apertura/latest/analysis/scientific-interpretation.html#broeg-weighting]: Broeg, Ch., Fernández, M., and Neuhäuser, R. (2005). *A new algorithm for differential photometry: computing an optimum artificial comparison star.* *Astronomische Nachrichten*, 326 (2), 134–142. [DOI: 10.1002/asna.200410350](<https://doi.org/10.1002/asna.200410350>)
