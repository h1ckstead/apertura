# Understanding the result

## Reading the result

A completed measurement includes the target's magnitude, its uncertainty (`MERR`) and observation time, expressed as a Julian Date (JD) in UTC. The report also identifies whether the reference stars were selected automatically or manually.

The measured magnitude is TG: an *untransformed DSLR green-channel measurement anchored to catalogue Johnson V*.[^/apertura/latest/analysis/understanding-the-result.html#aavso-colour] Currently, Apertura does not support TG to V colour transformations. The difference between TG and V may depend on stellar colour.

## How Apertura calculates magnitudes

### From measured flux to magnitude

The amount of light measured from a star depends on its brightness, the exposure and observing conditions.

Apertura uses the selected comparison stars' known catalogue Johnson V magnitudes to establish a **zero point** for each retained exposure. Think of the zero point as the adjustment that puts the measured instrumental magnitudes onto a catalogue-anchored scale. That same zero point is applied to the target and all reserved checks.[^/apertura/latest/analysis/understanding-the-result.html#aavso-magnitude]

### Ensemble Median

**Ensemble Median** calculates a zero point from every selected comparison star, then takes the **median** of those values for each exposure. All selected comparisons have equal standing: no comparison receives a larger statistical weight than another.

The median makes the zero point less sensitive to an unusually high or low value from an individual comparison. If only one comparison was selected, its value becomes the zero point for each retained exposure.

### Iteratively Weighted Ensemble Method

For time-series observations, Apertura can use an iterative weighting method based on **Broeg, Fernández and Neuhäuser (2005)**.[^/apertura/latest/analysis/understanding-the-result.html#broeg-weighting] It estimates which comparisons behave most consistently *relative to the others* across the observation.

The method compares each star's instrumental magnitude with a weighted average of the other comparison stars. Stars showing less scatter across exposures generally receive more weight, while those with greater scatter receive less. These weights are refined iteratively and then used to calculate a **weighted-mean zero point** for each exposure.

### Which method is used?

In **single-observation mode**, Apertura uses Ensemble Median, whether the observation contains one exposure or several. In **time-series mode**, it first attempts the Iteratively Weighted Ensemble Method. It requires at least **three comparisons**, **three retained exposures**, **one independent check** and a valid converged fit.

If those conditions are not met, or the weighting calculation fails, Apertura uses Ensemble Median instead. The comparison and check assignments remain fixed: changing the method does not trigger another reference-selection pass.

See [Differential photometry](<https://h1ckstead.github.io/apertura/latest/analysis/differential-photometry.html>) for the calculations.

## How Apertura selects reference stars

### Finding references of suitable brightness

Apertura prefers reference stars with an observed brightness similar to the target. A comparison star should provide a reliable measurement in the same exposures as the target, while a check star of similar brightness is more useful for assessing the target's measurement uncertainty.

The AAVSO recommends comparison stars within **one magnitude** of the target when using an ensemble.[^/apertura/latest/analysis/understanding-the-result.html#aavso-ensemble] Apertura uses that as its preferred range, but expands the search when too few suitable stars are available:

| Brightness range | Difference from the target | How Apertura uses it |
| --- | --- | --- |
| **Preferred** | Within ±1.0 mag | Tried first |
| **Expanded** | Within ±2.5 mag | Used when the preferred range cannot support a suitable comparison ensemble |
| **Unrestricted** | No brightness limit | Last resort for fields with too few suitable references |

These ranges apply in both directions: references may be brighter or fainter than the target. For example, around a target of instrumental magnitude 6, the preferred range extends from **5 to 7**, and the expanded range from **3.5 to 8.5**. Smaller magnitude numbers indicate brighter stars.

Illustrative magnitude windows around a target.

Apertura evaluates brightness using **flux measured in the same exposures**, accounting for changes in the target's brightness and any approved blend correction. These brightness ranges are used during automatic reference selection. When you assign comparison and check stars manually, Apertura does not exclude them based on these brightness preferences.

Every selected comparison and check measurement must have **SNR ≥ 20**. The AAVSO recommends SNR of at least **100** for comparison stars, while acknowledging that stars with SNR above 20 may be needed for faint observations.[^/apertura/latest/analysis/understanding-the-result.html#aavso-ensemble] Apertura favours high SNR when other considerations are comparable, but keeps suitably brightness-matched references in preference to reaching SNR 100. A target with SNR below 20 can still be measured; the low SNR will be noted in the report.

### Assigning comparisons and checks

Comparison stars establish the reference magnitude scale against which the target is measured. Check stars are calibrated against the comparisons but are kept out of the comparison ensemble itself. That independence allows their measured behaviour to reveal potential problems with the photometry.[^/apertura/latest/analysis/understanding-the-result.html#aavso-ensemble]

Apertura requires at least **one comparison and one check**. It prefers **three or more comparisons**, uses two when necessary, and accepts a single comparison only when a larger suitable ensemble cannot be retained. Apertura can reserve up to **three checks** when enough suitable references remain, without sacrificing the comparison ensemble unnecessarily. When assigning reference stars manually, you are not restricted to these preferred numbers.

All reserved checks have the same scientific purpose. Apertura designates the check **closest to the target in observed brightness** as the *primary check*. This is the check used to estimate time-series measurement uncertainty (MERR) when the necessary repeated measurements are available and for the relevant AAVSO reporting fields.

### Keeping a consistent set of stars and exposures

Apertura needs the same comparison ensemble throughout the retained observation. Otherwise, a change in reference stars could introduce a change in the magnitude zero point that resembles real target variability. **Every selected comparison and check must have a valid measurement in every retained frame.**

During **automatic selection**, Apertura chooses the stars and frames together. It may leave out a reference that is missing from too many exposures, or discard a small number of exposures so that a stronger set of references can be retained.

With **manual selection**, Apertura retains the exposures in which all suitable assigned comparison and check stars have valid measurements. Depending on your reference selection, this may result in fewer retained exposures than with automatic selection.

The detailed selection and frame-allocation rules are described in [Reference star selection](<https://h1ckstead.github.io/apertura/latest/analysis/reference-selection.html>).

## How Apertura calculates magnitude uncertainty

The uncertainty estimate (`MERR`) indicates how precisely the magnitude has been measured. Apertura chooses the method based on the observation mode and the exposures contributing to each measurement (see [Time-series binning](<https://h1ckstead.github.io/apertura/latest/analysis/analyzing-an-observation.html#time-series-binning>)).

AAVSO describes complementary approaches: use **the target’s repeatability** when its brightness is not expected to change appreciably during the observation, use **comparison- or check-star repeatability** when genuine changes in the target would affect its scatter, and use **detector-noise information** when repeated measurements cannot provide a suitable estimate.[^/apertura/latest/analysis/understanding-the-result.html#aavso-uncertainty]

### When target scatter is used

A single observation with **three or more contributing exposures** uses the sample standard deviation of the *target's* individual magnitudes. These exposures are reduced to **one** magnitude, and their variation measures the repeatability of that measurement, provided the target does not change appreciably over those exposures.[^/apertura/latest/analysis/understanding-the-result.html#aavso-target-scatter]

[![Target scatter](<https://h1ckstead.github.io/apertura/latest/assets/images/target-scatter-dark.svg#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/target-scatter-dark.svg>) [![Target scatter](<https://h1ckstead.github.io/apertura/latest/assets/images/target-scatter-light.svg#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/target-scatter-light.svg>)

AAVSO identifies three measurements as the minimum for a meaningful repeated-measurement mean and standard deviation.[^/apertura/latest/analysis/understanding-the-result.html#aavso-minimum]

### When check-star scatter is used

In a time series, target scatter may include real variability. If at least **three exposures** contribute to a measurement, Apertura can use the sample standard deviation of the **primary check**, provided its median magnitude in that measurement is within **2.0 mag** of the target magnitude.[^/apertura/latest/analysis/understanding-the-result.html#aavso-check-scatter]

[![Scatter in the measured magnitudes of the primary check star](<https://h1ckstead.github.io/apertura/latest/assets/images/primary-check-scatter-dark.svg#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/primary-check-scatter-dark.svg>) [![Scatter in the measured magnitudes of the primary check star](<https://h1ckstead.github.io/apertura/latest/assets/images/primary-check-scatter-light.svg#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/primary-check-scatter-light.svg>)

### When formal uncertainty is used

When too few exposures contribute to a point, or a suitable primary-check scatter estimate is unavailable, Apertura uses the formal uncertainty of the contributing target and comparison measurements. For a single exposure, this is its own detector-based estimate; for multiple exposures, it is propagated through their combination. This follows the detector-noise approach described by AAVSO.[^/apertura/latest/analysis/understanding-the-result.html#aavso-formal]

[![Expected measurement scatter from the estimated photometric uncertainty](<https://h1ckstead.github.io/apertura/latest/assets/images/formal-uncertainty-dark.svg#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/formal-uncertainty-dark.svg>) [![Expected measurement scatter from the estimated photometric uncertainty](<https://h1ckstead.github.io/apertura/latest/assets/images/formal-uncertainty-light.svg#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/formal-uncertainty-light.svg>)

The formal estimate may be increased using observed residual scatter from independent checks across the session (**check-calibrated** formal uncertainty). If no usable calibration evidence exists, Apertura uses the uncalibrated formal estimate and records that check-star calibration was unavailable. In an exceptional case where the target's SNR-based uncertainty cannot be calculated either, Apertura cannot produce a numerical MERR for that point.

> [!NOTE]
>
> **Info**
>
> A valid target or primary-check sample standard deviation takes precedence over formal uncertainty when choosing MERR, even if the formal estimate is larger.

### Scenarios at a glance

The table summarises the methods described above. Exposure counts refer to those actually contributing to one measurement, not all exposures in the session.

| Observing situation | When Apertura uses it | How MERR is calculated |
| --- | --- | --- |
| **Target not expected to change appreciably during the session** | **Single observation**, **3 or more** contributing exposures | **Target scatter:** sample standard deviation of the target magnitudes across those exposures. |
| **Target expected to change appreciably during the session** | **Time series**, point combining **3 or more** exposures, with a suitable primary check | **Check-star scatter:** sample standard deviation of the primary check magnitudes on those same exposures. |
| **One exposure per point** | Either mode, **1** contributing exposure | **Formal uncertainty:** estimate from the target’s detector SNR and reference-ensemble uncertainty. |
| **Two exposures per point** | Either mode, **2** contributing exposures | **Formal uncertainty:** combined from the exposures’ detector-based estimates. |
| **Primary-check scatter unsuitable** | **Time series**, point combining **3 or more** exposures, but the primary check cannot provide a suitable scatter estimate | **Formal uncertainty fallback:** detector-based estimate for that point. |

### Other uncertainty evidence

MERR covers random measurement uncertainty. Apertura records systematic contributions, such as uncertainty in a blend correction from contaminant catalogue information or the colour model, separately. Catalogue-anchor uncertainty and possible TG–V colour-related differences are also outside MERR.

The completed measurement retains MERR, formal uncertainty, repeatability evidence, and relevant diagnostics for subsequent interpretation. In the AAVSO Extended File Format, MERR is exported as `MAGERR`.[^/apertura/latest/analysis/understanding-the-result.html#aavso-magerr]

The mathematical details are covered in [Magnitude uncertainty](<https://h1ckstead.github.io/apertura/latest/analysis/uncertainty.html>).

## What check stars tell us

Apertura applies the same zero point to the check stars as to the target and compares their measured TG magnitudes with their catalogue V magnitudes.

Across an observing session, a check star can provide several kinds of evidence:

- **Scatter:** how much its measured magnitude varies from exposure to exposure.
- **Trends:** whether its measurements drift systematically during the session.
- **Catalogue difference:** how far its measured TG magnitude lies from catalogue V.

A check star can remain steady throughout a session and still show an offset from catalogue V. Scatter tells us about repeatability, while systematic offsets affect accuracy. When several checks are available, comparing their behaviour can help distinguish an issue with one star from behaviour shared across the observing sequence.

## Comparing check-star scatter with expected noise

A check star's measured brightness is expected to vary from exposure to exposure due to detector noise and uncertainty in the comparison ensemble. Apertura compares the **observed check-star variation** with the variation **predicted by its detector-noise and ensemble model**. Faint stars may naturally show more scatter than bright ones. Excess scatter may indicate measurement problems, changing observing conditions or other sources of variability. Inspect the images and observing conditions for possible causes.

[![Comparison of observed check star scatter with the expected noise](<https://h1ckstead.github.io/apertura/latest/assets/images/check-star-scatter-diff-dark.svg#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/check-star-scatter-diff-dark.svg>) [![Comparison of observed check star scatter with the expected noise](<https://h1ckstead.github.io/apertura/latest/assets/images/check-star-scatter-diff-light.svg#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/check-star-scatter-diff-light.svg>)

## Understanding colour-related differences

Because the camera's green response and the Johnson V passband differ, TG can be brighter or fainter than the true Johnson V magnitude, depending on the target's colour relative to the comparison ensemble and the instrument's spectral response.[^/apertura/latest/analysis/understanding-the-result.html#aavso-colour]

When using Ensemble Median, including as a fallback for time series, Apertura can estimate how much of a check star's catalogue offset may be due to its colour. The model requires sufficient colour information for the comparisons and the check star. The measured magnitudes remain unchanged. Check-star scatter and trends are assessed separately. See [Colour model](<https://h1ckstead.github.io/apertura/latest/analysis/photometry-interpretation.html#colour-model>) for the calculation.

## Putting the evidence together

Apertura distinguishes findings that **need review** from **other findings** that provide useful context. Here are some of the things you might see in your report:

- **Low target signal-to-noise ratio (SNR):** The target signal is weak relative to the estimated noise. Inspect the contributing exposures for possible image-quality problems and consider whether the measurement precision is sufficient.
- **Star profile or shape concerns:** Unusual roundness or profile measurements may indicate elongated stars, poor focus, crowding, or problems with aperture placement. Inspect the original images for possible causes and review the photometric apertures if necessary. If shape estimates are unavailable, Apertura flags the missing evidence.
- **Aperture concerns:** Review the aperture placement and size, background estimation, and possible contamination by neighbouring stars. Check whether the apertures adequately capture the target's light without including unwanted sources.
- **Check-star catalogue offset (TG–V) and colour-related differences:** See [Understanding colour-related differences](<#understanding-colour-related-differences>).
- **Check-star scatter across exposures:** See [Comparing check-star scatter with expected noise](<#comparing-check-star-scatter-with-expected-noise>).
- **Low measurement precision:** Consider whether the uncertainty is acceptable for your observing goals. If greater precision is needed, additional observations during a future session may help.

For the diagnostic statistics, see [Photometry interpretation](<https://h1ckstead.github.io/apertura/latest/analysis/photometry-interpretation.html>).

## What the status means

The initial status indicates whether Apertura recommends reviewing the completed measurement. Subsequent statuses record what you have decided to do with it.

| Status | What it means |
| --- | --- |
| `READY` | Analysis completed with no findings requiring review. |
| `REVIEW_RECOMMENDED` | Analysis completed with findings to inspect. Export blocked until accepted. |
| `ACCEPTED` | You reviewed and accepted a measurement marked REVIEW\_RECOMMENDED, allowing export. |
| `REJECTED` | You chose not to use the observation. AAVSO export is blocked. Rejected measurements are hidden from historical plots by default. |
| `EXPORTED` | An AAVSO export file has been created. Submission to AAVSO is a separate step. |
| `REPORTED` | You confirmed that the exported measurements were submitted to the AAVSO. |

If a result is marked `REVIEW_RECOMMENDED`, read the findings and decide whether to accept or reject the measurement. **You must accept it before exporting to the AAVSO.** Depending on the findings, you might want to inspect the source frames, review image calibration or check photometric apertures. You can accept the measurement without making changes if you are comfortable with the result.

[^/apertura/latest/analysis/understanding-the-result.html#aavso-ensemble]: AAVSO, *Guide to CCD/CMOS Photometry with Monochrome Cameras*, Version 1.0 (July 2022), §5.5, "Choose the check and comparison stars to use," pp. 75–77. [PDF](<https://aavso.org/wp-content/uploads/2026/07/CCD-CMOS-English.pdf>)

[^/apertura/latest/analysis/understanding-the-result.html#aavso-magnitude]: AAVSO, *Guide to CCD/CMOS Photometry with Monochrome Cameras*, Version 1.0 (July 2022), §5.6, "Measure the magnitude," pp. 77–79. [PDF](<https://aavso.org/wp-content/uploads/2026/07/CCD-CMOS-English.pdf>)

[^/apertura/latest/analysis/understanding-the-result.html#broeg-weighting]: Broeg, Ch., Fernández, M., and Neuhäuser, R. (2005). *A new algorithm for differential photometry: computing an optimum artificial comparison star.* *Astronomische Nachrichten*, 326 (2), 134–142, §2.2, pp. 136–137. [DOI: 10.1002/asna.200410350](<https://doi.org/10.1002/asna.200410350>)

[^/apertura/latest/analysis/understanding-the-result.html#aavso-colour]: AAVSO, *The AAVSO DSLR Observing Manual*, Version 1.4 (2016), §§6.2, 6.4–6.5, "Instrumental, differential and standardized magnitudes," "Spectral response of DSLR color channels," and "Traditional extinction correction and transformation." [PDF](<https://aavso.org/wp-content/uploads/2026/07/DSLR-English-1.4.pdf>)

[^/apertura/latest/analysis/understanding-the-result.html#aavso-uncertainty]: AAVSO, *Guide to CCD/CMOS Photometry with Monochrome Cameras*, Version 1.0 (July 2022), §5.7, "Measure the uncertainty," pp. 79–81. [PDF](<https://aavso.org/wp-content/uploads/2026/07/CCD-CMOS-English.pdf>)

[^/apertura/latest/analysis/understanding-the-result.html#aavso-minimum]: AAVSO, *Guide to CCD/CMOS Photometry with Monochrome Cameras*, Version 1.0 (July 2022), §4.6.3, "Deciding how many images to make," p. 65. [PDF](<https://aavso.org/wp-content/uploads/2026/07/CCD-CMOS-English.pdf>)

[^/apertura/latest/analysis/understanding-the-result.html#aavso-target-scatter]: Price, A., *AAVSO Guide to Photometric Uncertainty* (CHOICE supplementary material), Technique 1, "Standard Deviation of the Variable Star," p. 13. [PDF](<https://cdn.aavso.org/archive/sites/default/files/publications/Uncertainty-V9.pdf>)

[^/apertura/latest/analysis/understanding-the-result.html#aavso-check-scatter]: Price, A., *AAVSO Guide to Photometric Uncertainty* (CHOICE supplementary material), Technique 2, "Standard Deviation of a Check Star," pp. 13–14. [PDF](<https://cdn.aavso.org/archive/sites/default/files/publications/Uncertainty-V9.pdf>)

[^/apertura/latest/analysis/understanding-the-result.html#aavso-formal]: Price, A., *AAVSO Guide to Photometric Uncertainty* (CHOICE supplementary material), Technique 4, "CCD Equation," and Technique 5, "1/SNR," pp. 15–16. [PDF](<https://cdn.aavso.org/archive/sites/default/files/publications/Uncertainty-V9.pdf>)

[^/apertura/latest/analysis/understanding-the-result.html#aavso-magerr]: AAVSO, [AAVSO Extended File Format](<https://archive.aavso.org/aavso-extended-file-format/>), "Data," MAGERR field.
