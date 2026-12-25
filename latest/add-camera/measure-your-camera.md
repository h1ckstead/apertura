# How to measure your camera

There are three ways to characterize your camera in Apertura:

- **[Full](<#full-camera-characterization>):** Measure all the camera parameters needed for photometry (30–50 minutes per ISO).
- **[Fast](<#fast-camera-characterization>):** Clear skies tonight and you'd rather get straight to observing? Measure gain and read noise with just four frames per ISO and use an estimated linearity limit (a few minutes per ISO).
- **[Partial](<#partial-camera-characterization>):** Already know some of your camera's parameters? Measure only the missing ones.

To get started, you'll need:

- camera and lens
- stable, evenly illuminated surface (wall, lightbox, iPad, Kindle, etc.)
- tripod or something to keep the camera fixed
- means to transfer the images to your computer
- a little bit of free time and patience

You don't have to measure every possible ISO. Start with the one you're most likely to use and add more later.

## Full camera characterization

### 1\. Create a folder for the camera

Start by choosing or creating one root folder for the photos. Every subfolder and frame will live inside it.

Example:

```
camera-calibration/
```

### 2\. Photograph the response series

For each ISO you want to characterize, you will need to take a series of photographs of a **stable, evenly illuminated surface** (a wall, an empty Kindle page, a tracing panel, etc.).

Set the camera to shoot **RAW images** (not JPEG), set mode to **Manual** (or Bulb, depending on the camera). Set the lens to **manual focus** and choose the aperture (avoid going above f/7). Exact focus is not important for this measurement, if the illuminated surface has visible texture or pixels, defocus it slightly so that this structure is not visible. Mount the camera on a tripod or otherwise keep it fixed.

Start by experimenting with a shorter exposure first to understand how far your exposure are from the desired clipping level. Aim for clipping at around **38–42 seconds**. Clipping at 10 seconds? Reduce the brightness of your light source. Still not clipping at 40 seconds? You'll need a little more light. You can also adjust the aperture within the recommended range. Use the camera's histogram or highlight warning (“blinkies”) to check for clipping. Keep in mind that these are based on the JPEG preview, so Apertura will determine the actual RAW clipping level from the files. Once set, **do not change the aperture, focus, camera position or illumination during the series.**

> [!TIP]
>
> You can also connect the camera to your computer and use tethered capture and check for RAW clipping live in an image editor or Siril. Check the central part of the image rather than the edges.

Once you have established the correct settings begin capturing the frames for camera characterisation. Start with a 2-second exposure and increase the exposure time in 2-second increments. Continue for a few steps beyond clipping to make sure you capture clipping in both green channels. Repeat the entire sequence at least three times.

> [!NOTE]
>
> **Info**
>
> Why so many frames? Apertura does not only measure how bright each exposure is. It also measures the small differences between repeated response frames to estimate gain. It uses the bias frames for read noise and the dark frames for dark current. Three frames at each level is the minimum Apertura requires, but taking a few more can help.

> [!NOTE]
>
> **Example series for one ISO**
>
> If you've adjusted your illumination so that clipping begins at around 40 seconds, use the following exposure sequence: 2s, 4s, 6s, 8s, …, 38s, 40s, 42s, 44s, 46s. The longer exposures are deliberately overexposed to give Apertura enough information to determine where your camera saturates. Repeat the entire sequence at least three times.

The exact shutter speeds depend on your camera. Use available settings rather than trying to match this example exactly. If you're not sure where clipping starts, take a few extra levels. Apertura checks the measured values in both green channels, so the example is a starting point rather than a guarantee that the series will pass.

Save these files in:

```
iso_number/
    response/
```

> [!NOTE]
>
> **Info**
>
> The `iso_number/` folder name does not determine the ISO. Apertura reads the ISO and exposure time from the RAW metadata. The folder is only for your convenience, so you can name it however you like.

Repeat this for every ISO you want to measure. After this step, your folders might look like this:

```
camera-calibration/
   iso400/
       response/
   iso800/
       response/
   iso1600/
       response/
```

### 3\. Capture bias frames

- cover the lens and the viewfinder
- use the **shortest exposure time your camera allows**
- capture at least **3 RAW frames**

Save them in:

```
iso_number/
    bias/
```

Repeat this for each characterized ISO setting

After this step you'll end up with something like this:

```
camera-calibration/
    iso400/
        response/
        bias/
    iso800/
        response/
        bias/
    iso1600/
       response/
       bias/
```

### 4\. Capture dark frames

Apertura stores one dark-current characterization **per camera** and can reuse it when you add another ISO. Dark current depends on sensor temperature, so try to keep the temperature reasonably stable during the series. You may want to measure it again if your observing conditions change considerably.

- cover the lens and the viewfinder
- choose an ISO for which gain is already available or will be measured
- capture at least **3 different long exposure times**
- capture at least **3 RAW frames at each exposure time** (5 recommended)

Choose exposure times that cover a reasonably wide range. Apertura is looking for how the camera's dark noise changes as the exposure gets longer, so several very similar exposure times are less useful than measurements spread across the range.

As a practical starting point, **30s, 60s and 90s** is a minimal useful series. Longer exposures can be useful for cameras with very low dark current, where the change may be difficult to measure over shorter intervals.

Save them in:

```
camera-calibration/
    darks/
```

### 5\. Let Apertura measure

When finished, select:

```
camera-calibration/
```

Apertura will find the ISO groups, response frames, bias frames and camera-level dark series automatically.

## Fast camera characterization

Apertura supports a faster method for characterizing your camera by measuring gain, read noise and dark current and estimating the linearity limit. This is suitable for someone who just wants to do photometry ASAP and doesn't have time to run full characterisation process. It is still recommended to complete it when you have time.

### Capture dark frames

Follow the dark-frame capture instructions above. Dark current is measured once per camera and reused across all ISOs. If you are adding another ISO to an existing camera profile, you don't need to capture or measure dark frames.

### Capture response and bias frames

For each ISO you'll need:

Two RAW response frames at the same exposure time, reaching approximately two-thirds of the maximum RAW ADU value without saturation. Two bias frames. Save these frames in the respective response/ and bias/ folders.

### Estimate the linearity limit

Apertura can estimate the linearity limit as 75% of a known clipping value, the nominal ADC maximum or the RAW white level, depending on the available information. You can measure the full RAW response later to obtain an experimentally verified linearity limit.

## Partial camera characterization

If you already know some of your camera's parameters, you can measure only those you need and enter the remaining values manually. Follow the capture instructions for the parameters you want to measure and include only the corresponding folders.

| Parameter | Required frames |
| --- | --- |
| Linearity and clipping | At least 3 response frames per exposure level, following the complete response series instructions |
| Gain and read noise | 2 response frames at the same exposure time and 2 bias frames |
| Read noise | 2 bias frames and known gain at the same ISO |
| Dark current | At least 3 dark exposure levels with 3 frames per level and known gain at the acquisition ISO |

For instructions on setting up and saving your camera profile in Apertura, see [Camera setup](<https://h1ckstead.github.io/apertura/latest/add-camera/camera-setup.html>). If you would like to understand the results of your camera characterization, including the plots, see [Understanding camera parameters](<https://h1ckstead.github.io/apertura/latest/add-camera/understanding-camera-parameters.html>).
