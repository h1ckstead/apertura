# Measurement eligibility

Before Apertura can calculate a target's magnitude, it needs to establish which imported measurements and reference stars can be trusted. It checks the detector measurements, identifies the stars behind the imported aperture labels, and looks for light from neighbouring stars that could distort the results. These steps take place before comparison and check stars are selected.

For the imported measurements, practical review steps and blend-detection limitations, see [Analysing an observation](<https://h1ckstead.github.io/apertura/latest/analysis/analyzing-an-observation.html>).

## Checking the measurements

Instrumental magnitude expresses the measured stellar flux on a logarithmic scale:[^/apertura/latest/analysis/measurement-eligibility.html#aavso-magnitude]

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>m</mi><mi>inst</mi></msub><mo>=</mo><mo>−</mo><mn>2.5</mn><msub><mi>log</mi><mn>10</mn></msub><mo>(</mo><mi>F</mi><mo>)</mo> </math>

Here, `F` is the measured net stellar flux in ADU. The logarithm requires a finite, positive value. Apertura uses the same instrumental scale for stars measured in a given frame; the zero-point calculation later establishes the magnitude scale from catalogue stars.

Even a positive flux is not necessarily reliable. If the detector response is no longer linear, a change in recorded signal no longer represents the corresponding change in the amount of light. Apertura compares the measured peak with the linearity boundary in the selected camera profile and records clipping separately. The camera profile also provides the detector parameters used to estimate the signal-to-noise ratio (SNR).

### Signal-to-noise ratio calculation

The uncertainty of a flux measurement depends on the number of photons collected, the background and the noise introduced by the detector. Estimating SNR allows Apertura to screen reference measurements and assess the target signal on the same physical basis.

Let `F` be the net source flux in ADU and `G` the detector gain in electrons per ADU for the selected ISO and green mode. The source signal is `S = GF` electrons. Let `B` be the mean sky level per pixel converted from ADU to electrons, `D = dt` the dark current accumulated per pixel during an exposure of duration `t`, and `Rₑ` the read noise in electrons per pixel. Here `d` is the dark current in electrons per pixel per second.

Apertura calculates:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <mi>SNR</mi><mo>=</mo><mfrac><mi>S</mi><msqrt><mrow><msub><mi>S</mi><mtext>noise</mtext></msub><mo>+</mo><msub><mi>n</mi><mtext>ap</mtext></msub><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mfrac><msub><mi>n</mi><mtext>ap</mtext></msub><msub><mi>n</mi><mtext>sky</mtext></msub></mfrac><mo>)</mo></mrow><mrow><mo>(</mo><mi>B</mi><mo>+</mo><mi>D</mi><mo>+</mo><msup><msub><mi>R</mi><mtext>e</mtext></msub><mn>2</mn></msup><mo>)</mo></mrow></mrow></msqrt></mfrac> </math>

Here, `nₐₚ` is the number of source-aperture pixels and `nₛₖᵧ` the number of sky-annulus pixels. The factor (1 + nₐₚ/nₛₖᵧ) accounts for noise introduced when estimating the background from the sky annulus.

Normally `S_noise = S`. When a target blend correction is applied, `S` uses the corrected flux, while `S_noise` uses the original measured flux: photons from the contaminant still contributed shot noise.

SNR requires a positive source signal, a positive sky-pixel count and positive calculated variance. The minimum reference-star SNR is 20 by default. A lower target SNR is assessed during [interpretation](<https://h1ckstead.github.io/apertura/latest/analysis/photometry-interpretation.html#review-criteria>). The conversion from SNR to magnitude uncertainty is described in [Magnitude uncertainty](<https://h1ckstead.github.io/apertura/latest/analysis/uncertainty.html>).

## Identifying the reference stars

Imported aperture labels identify measurements within a file, not necessarily the same astronomical star across different observing sessions. For example, `C7` tells Apertura which aperture was measured, but does not establish the identity of the star inside it.

Apertura compares each reference aperture's measured sky position with saved reference star catalogue coordinates to assign a persistent star identifier (the AUID for stars from an AAVSO chart). It checks for ambiguous matches and prevents two retained apertures from being assigned to the same catalogue star.

The automatic matching limit is **30 arcseconds**. When the field contains enough reliable positional information, Apertura can also compensate for a systematic shift or affine distortion between the measured coordinates and the catalogue positions.

### Automatic coordinate matching and field correction

#### Angular separation

The position of an imported aperture is the median right ascension and median declination across the measurement table, accounting for the wrap at 0h in right ascension. Apertura compares this position with each saved catalogue position using the haversine form of the great-circle separation. With all angles expressed in radians:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <mi>h</mi><mo>=</mo><msup><mrow><mi>sin</mi><mrow><mo>(</mo><mfrac><mrow><mi>Δ</mi><mi>δ</mi></mrow><mn>2</mn></mfrac><mo>)</mo></mrow></mrow><mn>2</mn></msup><mo>+</mo><mrow><mi>cos</mi><mrow><mo>(</mo><msub><mi>δ</mi><mn>1</mn></msub><mo>)</mo></mrow></mrow><mrow><mi>cos</mi><mrow><mo>(</mo><msub><mi>δ</mi><mn>2</mn></msub><mo>)</mo></mrow></mrow><msup><mrow><mi>sin</mi><mrow><mo>(</mo><mfrac><mrow><mi>Δ</mi><mi>α</mi></mrow><mn>2</mn></mfrac><mo>)</mo></mrow></mrow><mn>2</mn></msup> </math> <math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <mi>θ</mi><mo>=</mo><mn>2</mn><mrow><mi>arcsin</mi><mrow><mo>(</mo><msqrt><mi>h</mi></msqrt><mo>)</mo></mrow></mrow> </math>

Here Δα and Δδ are the differences in right ascension and declination. The separation θ is converted to arcseconds for matching. By default, the nearest catalogue star must be within 30 arcseconds, and its separation must be at least 3 arcseconds smaller than that of the next-nearest candidate.

#### Field correction

A small systematic positional error can affect several stars in the same field. When some reference apertures cannot be matched securely, Apertura looks for at least five distinct secure matches to act as anchors. It projects the measured and catalogue positions onto a common gnomonic (TAN) tangent plane, where positions can be treated as two-dimensional coordinates in arcseconds. It then fits an affine transformation to account for a shift and linear distortion of the field:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <mi>q</mi><mo>=</mo><mi>A</mi><mi>p</mi><mo>+</mo><mi>b</mi> </math>

Here `p` and `q` are the two-component measured and corrected tangent-plane positions, `A` is a 2 × 2 matrix and `b` is a two-component translation. Apertura uses random sample consensus (RANSAC), which looks for a transformation supported by the majority of anchors rather than allowing a discrepant anchor to determine the fit. The residual is the Euclidean distance between the predicted and catalogue positions. A strict majority of at least five anchors must agree within 5 arcseconds, including after the final least-squares fit.

The anchors must also be distributed across the field so that the transformation is constrained in both dimensions: the smaller principal spatial spread must be at least 10 arcseconds and at least 10% of the larger spread. This requirement applies to both the measured and catalogue anchor sets, before fitting and among the final inliers.

The correction is applied only to unresolved apertures. Their corrected coordinates are converted back to sky positions and checked using the same angular matching criteria. Secure original matches retain their identities.

## Checking for contamination from nearby stars

Apertura uses the saved reference-field information to identify known blends and examine other stars that might contaminate the target or reference apertures. It considers their catalogue positions, relative brightness, and estimated aperture geometry. References already marked as contaminated are excluded from comparison and check-star selection.

### Correcting known blends

If an approved contaminant contributes light to the target aperture, Apertura can estimate that contribution and subtract it before the comparison ensemble is selected. This is a correction to the measured target flux, not a transformation of the final TG magnitude into Johnson V.

#### Estimating contaminant flux from colour

Apertura needs to estimate how bright a contaminating star would appear through the camera's green channel, using its catalogue Johnson V magnitude and B−V colour index. The camera's green-channel response differs from Johnson V, and the difference depends partly on stellar colour.[^/apertura/latest/analysis/measurement-eligibility.html#aavso-colour] Apertura therefore fits a colour-dependent relationship from measured reference stars.

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>V</mi><mi>j</mi></msub><mo>−</mo>   <msub><mi>g</mi><mrow><mi>j</mi><mo>,</mo><mi>t</mi></mrow></msub>   <mo>=</mo><msub><mi>Z</mi><mi>t</mi></msub><mo>+</mo>   <mi>C</mi><msub><mrow><mo>(</mo><mi>B</mi><mo>−</mo><mi>V</mi><mo>)</mo></mrow><mi>j</mi></msub> </math>

In this relationship:

- `Vⱼ` is reference star `j`'s catalogue Johnson V magnitude.
- `gⱼ,ₜ` is its instrumental green magnitude in frame `t`, calculated as `−2.5 log₁₀(Fⱼ,ₜ)`.
- `Zₜ` is the fitted zero point for that frame.
- `C` is the colour coefficient, shared across the observation.
- `(B−V)ⱼ` is the reference star's catalogue colour index.

Apertura uses a pool of measured reference stars available at this stage, **before the final comparison ensemble has been chosen**. It fits the relationship iteratively, limiting the influence of large residuals. For the fit to be accepted, it needs at least **5 measured references** with known B−V, a colour-index range of at least **0.50 mag**, and a final residual RMS of **0.10 mag or less**. These are Apertura's fit-quality requirements, rather than universal limits for a photometric colour fit.

Once the model is fitted, the predicted flux of approved contaminant `k` in frame `t` is:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msubsup><mi>F</mi><mrow><mi>k</mi><mo>,</mo><mi>t</mi></mrow><mtext>pred</mtext></msubsup>   <mo>=</mo>   <msup><mn>10</mn><mrow>     <mo>−</mo><mn>0.4</mn><mo>[</mo><msub><mi>V</mi><mi>k</mi></msub>     <mo>−</mo><msub><mi>Z</mi><mi>t</mi></msub><mo>−</mo>     <mi>C</mi><msub><mrow><mo>(</mo><mi>B</mi><mo>−</mo><mi>V</mi><mo>)</mo></mrow><mi>k</mi></msub>     <mo>]</mo>   </mrow></msup> </math>

#### Subtracting contaminant light

Apertura subtracts the predicted contaminant contributions from the original target flux in each frame:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>F</mi><mrow><mtext>target, corrected, </mtext><mi>t</mi></mrow></msub>   <mo>=</mo><msub><mi>F</mi><mrow><mtext>target, raw, </mtext><mi>t</mi></mrow></msub>   <mo>−</mo><munder><mo>∑</mo><mi>k</mi></munder>   <msubsup><mi>F</mi><mrow><mi>k</mi><mo>,</mo><mi>t</mi></mrow><mtext>pred</mtext></msubsup> </math>

The corresponding change in instrumental magnitude is:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <mi>Δ</mi><msub><mi>m</mi><mi>t</mi></msub><mo>=</mo><mo>−</mo><mn>2.5</mn>   <msub><mi>log</mi><mn>10</mn></msub><mo>(</mo><mfrac>     <msub><mi>F</mi><mrow><mtext>target, corrected, </mtext><mi>t</mi></mrow></msub>     <msub><mi>F</mi><mrow><mtext>target, raw, </mtext><mi>t</mi></mrow></msub>   </mfrac><mo>)</mo> </math>

Removing light that came from nearby stars makes the corrected target flux smaller. Since smaller flux corresponds to larger magnitude, the magnitude correction is positive: the corrected measurement indicates a fainter target.

#### Estimating correction uncertainty

Apertura estimates the uncertainty of each predicted contaminant flux using the fitted colour model's covariance and the available catalogue magnitude and colour uncertainties. It combines the individual flux uncertainties in quadrature and converts the result into magnitude units:

<math display="block" xmlns="http://www.w3.org/1998/Math/MathML">   <msub><mi>σ</mi><mrow><mtext>blend, </mtext><mi>t</mi></mrow></msub><mo>=</mo>   <mfrac><mn>2.5</mn><mrow><mi>ln</mi><mo>(</mo><mn>10</mn><mo>)</mo></mrow></mfrac>   <mfrac><msqrt><munder><mo>∑</mo><mi>k</mi></munder>   <msubsup><mi>σ</mi><mrow><mi>F</mi><mo>,</mo><mi>k</mi><mo>,</mo><mi>t</mi></mrow><mn>2</mn></msubsup>   </msqrt><msub><mi>F</mi><mrow><mtext>target, corrected, </mtext><mi>t</mi></mrow></msub></mfrac> </math>

This is an approximation: correlations between the predicted flux errors of different contaminants are not propagated separately. The estimated blend-correction uncertainty is a separate systematic contribution and does not become part of the measurement uncertainty (MERR).

#### When the correction can be used

Every approved contaminant must have catalogue V and B−V information, the reference-star colour fit must pass its quality checks, and the corrected target flux must remain finite and positive in every corrected frame. If these requirements are not met, Apertura cannot apply the correction and stops before photometry.

[^/apertura/latest/analysis/measurement-eligibility.html#aavso-magnitude]: AAVSO, *Guide to CCD/CMOS Photometry with Monochrome Cameras*, Version 1.0 (July 2022), §5.6, "Measure the magnitude," p. 77. [PDF](<https://aavso.org/wp-content/uploads/2026/07/CCD-CMOS-English.pdf>)

[^/apertura/latest/analysis/measurement-eligibility.html#aavso-colour]: AAVSO, *The AAVSO DSLR Observing Manual*, Version 1.4 (2016), §§6.4–6.5, "Spectral response of DSLR color channels" and "Traditional extinction correction and transformation." [PDF](<https://aavso.org/wp-content/uploads/2026/07/DSLR-English-1.4.pdf>)
