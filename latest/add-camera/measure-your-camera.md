# How to measure your camera

Measuring your camera helps you choose suitable exposures for photometry. Apertura uses the results to flag stars that may be too bright for reliable measurements and to calculate the uncertainty of your observations. Camera characteristics vary with ISO, so start with the ISO you expect to use most often. Apertura saves the results in your camera profile, and you can always add more ISOs later. You can take the frames yourself or let Apertura control a [supported Canon camera](<https://h1ckstead.github.io/apertura/latest/add-camera/supported-cameras.html>).

## Before you begin

### Choose mode

- **Full.** Start here for a new camera or a new ISO. Apertura measures gain, read noise, linearity and clipping. Allow about 13–35 minutes per ISO with three frames at each exposure time.
- **Fast.** Clear skies tonight and you'd rather get straight to observing? Measure gain and read noise with just five frames per ISO and use an estimated linearity limit (about 1–2 minutes per ISO).
- **Partial.** Already know some of your camera's parameters? [Measure only the missing ones](<#partial-measurement>). If you already know the gain at the relevant ISOs, you can measure read noise, dark current or both without setting up a light.

> [!NOTE]
>
> **Info**
>
> Allow extra time for setup. Both Full and Fast also include dark frames unless you've already measured dark current. One set takes about 21 minutes of exposure time and covers all ISOs.

### Gather equipment

To get started, you'll need:

- camera and lens
- stable, evenly illuminated surface if you're measuring gain or linearity
- tripod or something to keep the camera fixed
- a fully charged battery or an external power supply
- a lens cap and a way to cover the optical viewfinder, if your camera has one
- a USB cable or another way to transfer the images to your computer
- enough free space for the RAW files
- a little bit of free time and patience

### Prepare your camera and light

Turn off long-exposure noise reduction, highlight protection, multiple exposure, HDR and bracketing. Set the lens to **manual focus**. If you're taking the frames yourself, set the camera to shoot **RAW images** (not JPEG) in **Manual** or **Bulb** mode. If you're setting the aperture yourself, avoid f-numbers higher than about f/7.[^/apertura/latest/add-camera/measure-your-camera.html#aavso-aperture]

To measure gain or linearity at each ISO, you'll need to take a series of photographs of a **stable, evenly illuminated surface** (a wall, an empty e-reader page, a tracing panel, etc.). Mount the camera on a tripod or otherwise keep it fixed. Fill the frame with the surface and avoid shadows and reflections. If you're using a screen, turn off automatic brightness and make sure it won't go to sleep.

Exact focus is not important for this measurement. If the illuminated surface has visible texture or pixels, defocus it slightly so that this structure is not visible.

Continue with [a connected camera](<#capturing-with-a-connected-camera>) or [take the frames yourself](<#taking-the-frames-yourself>).

## Capturing with a connected camera

Connect your camera with a USB cable, turn it on and choose **Measure with a connected camera** when [adding a camera](<https://h1ckstead.github.io/apertura/latest/add-camera/camera-setup.html>).

[![Add camera wizard with Measure with a connected camera selected for a Canon camera](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/choose-method-auto-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/choose-method-auto-dark.webp#only-dark>) [![Add camera wizard with Measure with a connected camera selected for a Canon camera](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/choose-method-auto-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/choose-method-auto-light.webp#only-light>)

If Apertura doesn't see your camera, close any other software that might be using it, such as EOS Utility.

### Prepare your camera

Choose the measurement mode (Full, Fast or Partial), the ISOs to measure and a folder where the images will be saved. Apertura shows the minimum capture time before you start.

[![Choosing the measurement mode](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/connected-mode-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/connected-mode-dark.webp#only-dark>) [![Choosing the measurement mode](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/connected-mode-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/connected-mode-light.webp#only-light>) [![Selecting the ISOs to measure](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/connected-iso-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/connected-iso-dark.webp#only-dark>) [![Selecting the ISOs to measure](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/connected-iso-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/connected-iso-light.webp#only-light>) [![Choosing where to save the captured images](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/connceted-folder-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/connceted-folder-dark.webp#only-dark>) [![Choosing where to save the captured images](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/connceted-folder-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/connceted-folder-light.webp#only-light>)

Click **Next** and the capture window opens.

### Capture frames

From here on, Apertura runs the camera. It sets RAW, the ISO and every exposure, and puts your original settings back when it's done. If it needs your hand, for example to turn the mode dial, it tells you exactly what to do and carries on as soon as the camera reports the change.

[![Apertura waiting for the camera's mode dial to be turned to B](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/mode-dial-b-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/mode-dial-b-dark.webp#only-dark>) [![Apertura waiting for the camera's mode dial to be turned to B](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/mode-dial-b-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/mode-dial-b-light.webp#only-light>)

If you're taking response frames, you'll need to **Test light** at each ISO. Apertura takes short test exposures to estimate when the camera will clip and adjusts the aperture as needed if your lens allows it. If aperture adjustments are not enough you'll be asked to adjust the lighting. This allows to quickly set required light

[![Light setup at ISO 400 showing clipping at about 85 seconds and suggesting more light](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/light-setup-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/light-setup-dark.webp#only-dark>) [![Light setup at ISO 400 showing clipping at about 85 seconds and suggesting more light](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/light-setup-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/light-setup-light.webp#only-light>)

While it works, you can watch the green response and camera temperature plots fill in, or just carry on using Apertura. Before the dark and bias frames, you'll be asked once to cover the lens and viewfinder.

[![ISO 200 response capture with live green response and camera temperature plots](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/cc-series-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/cc-series-dark.webp#only-dark>) [![ISO 400 response capture with live green response and camera temperature plots](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/cc-series-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/cc-series-light.webp#only-light>)

> [!NOTE]
>
> **Interruptions and recovery**
>
> If the light goes out, the cable comes loose or the disk fills up, Apertura pauses and tells you what to fix. Reconnect the same camera if needed. Capture resumes with the interrupted frame.

### Measure

When capture is complete, select **Measure** to start measuring the captured frames. Your RAW files stay in the capture folder, so you can always measure them again from files. Once Apertura finishes, click **Save**.

[![Completed capture at ISO 800 with the Measure button enabled](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/capture-complete-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/capture-complete-dark.webp#only-dark>) [![Completed capture at ISO 800 with the Measure button enabled](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/capture-complete-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/capture-complete-light.webp#only-light>)

## Taking the frames yourself

### Create a folder for the camera

Start by choosing or creating one root folder for the photos. Every subfolder and frame will live inside it. For Full or Fast at two ISOs, you'll end up with something like this:

```
Canon EOS R8/
    iso200/
        response/
        bias/
    iso400/
        response/
        bias/
    dark/
```

Apertura reads the ISO and exposure time from the RAW metadata. You can name the ISO folders however you like. Keep the folder names `response/`, `bias/` and `dark/` as shown.

For [Partial](<#partial-measurement>), create only the folders you need. If you're measuring just read noise, dark current or both, skip the clipping check.

### Find the clipping time

Choose the ISO and aperture. For each ISO, aim for clipping between **20 and 60 seconds**. Clipping at 10 seconds? Reduce the brightness of your light source. Still not clipping at 60 seconds? You'll need a little more light. You can also adjust the aperture within the recommended range.

Use the camera's histogram or highlight warning (“blinkies”) to check for clipping. At the clipping point, the histogram reaches the right edge and the illuminated surface begins to flash if highlight warnings are enabled. Keep in mind that these are based on the JPEG preview, so use them as a rough guide.

> [!TIP]
>
> You can also connect the camera to your computer and use tethered capture to check for RAW clipping live in an image editor or Siril. Check the central part of the image rather than the edges.

Once you've set up the light, **do not change the aperture, focus, camera position or illumination during the series.** Follow the instructions for your chosen measurement mode ([Full](<#full-measurement>), [Fast](<#fast-measurement>) or [Partial](<#partial-measurement>)), then continue with [bias frames](<#capture-bias-frames>) and [dark frames](<#capture-dark-frames>) as needed.

### Full measurement

Start with a short exposure of 1–2 seconds and gradually increase the exposure time, aiming for around 20 different exposure times across the series. You can use equal intervals throughout or take smaller steps at the beginning and at the end (as you approach clipping), with larger steps in between. Continue for a few steps beyond clipping so that both green channels have a chance to saturate.

Take **at least 3 RAW frames at each exposure time** before moving on to the next setting. Leave the test shots out of the series. Save the frames in the `response/` folder for that ISO.

> [!NOTE]
>
> **Example exposure times for one ISO**
>
> You can choose the example closest to what you saw in your test shots. All exposure times are in seconds.
>
> | Clipping begins around | Exposure times |
> | --- | --- |
> | 20 seconds | 1, 2, 3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 19, 20, 21, 22, 24 |
> | 40 seconds | 2, 3, 5, 6, 8, 10, 11, 13, 16, 20, 24, 28, 32, 36, 38, 40, 42, 44, 48 |
> | 60 seconds | 2, 5, 7, 10, 12, 14, 17, 19, 24, 30, 36, 42, 48, 54, 57, 60, 63, 66, 72 |
>
> For example, if clipping begins at around 40 seconds, take three shots at 2 seconds, three at 3 seconds and so on up to 48 seconds. That's **57 frames** in total.

The exact shutter speeds depend on your camera. Use available settings rather than trying to match the example exactly. If you're not sure where clipping starts, take a few extra levels. Apertura checks the measured values in both green channels to determine the actual RAW clipping level.

> [!NOTE]
>
> **Info**
>
> Why so many frames? Apertura does not only measure how bright each exposure is. It also measures the small differences between repeated response frames to estimate gain. It uses the bias frames for read noise and the dark frames for dark current. Three frames at each level is the minimum Apertura requires, but taking a few more can help.

### Fast measurement

Take two RAW frames at the same exposure time, without clipping. Use **two-thirds of the estimated clipping time**, rounded to the nearest whole second (at least 1 second). For example, if clipping begins at 40 seconds, take both frames at 27 seconds. Save them in the `response/` folder for that ISO.

Apertura can estimate the linearity limit as 75% of a known clipping value, the nominal ADC maximum or the RAW white level, depending on the available information. You can measure the full RAW response later to obtain an experimentally verified linearity limit.

### Partial measurement

Measuring linearity as well as gain? The full response series replaces the pair of response frames.

| What to measure | Frames to capture | Known gain needed |
| --- | --- | --- |
| Linearity and clipping | [Complete response series](<#full-measurement>) | None |
| Gain and read noise | [Two matching response frames](<#fast-measurement>) and [three bias frames](<#capture-bias-frames>) | None |
| Read noise only | [Three bias frames](<#capture-bias-frames>) | Gain at the same ISO |
| Dark current | [One set of dark frames](<#capture-dark-frames>) | Gain at the ISO used for dark frames |

If the gain you need isn't saved, you can enter it or measure it in the same session.

### Capture bias frames

Take bias frames for Full, Fast or any Partial measurement that includes read noise.

- cover the lens and the viewfinder
- use the **shortest exposure time your camera allows**
- capture at least **3 RAW frames**

Repeat this for each ISO you're measuring and save the frames in its `bias/` folder.

### Capture dark frames

Take dark frames for Full or Fast if you haven't already measured dark current, or if you chose it in Partial. Apertura stores one dark-current characterisation **per camera** and can reuse it when you add another ISO. Dark current depends on sensor temperature, so try to keep the temperature reasonably stable during the series. You may want to measure it again if your observing conditions change considerably.

- cover the lens and the viewfinder
- choose an ISO for which gain is already available or will be measured
- use exposure times of **20, 40, 60, 80, 100 and 120 seconds**
- capture **3 RAW frames at each exposure time** (18 frames in total)

If you took more than three frames at each exposure time in the response series, use the same number for the dark frames. Save these frames in the `dark/` folder at the root of your camera folder.

Why such a wide range of exposure times? Apertura is looking for how the camera's dark noise changes as the exposure gets longer, so several very similar exposure times are less useful than measurements spread across the range. For cameras with very low dark current, the change may be difficult to measure over shorter intervals.

### Measure and save

In **Add camera**, choose **Measure from files** and click **Next**. Select the root folder containing your frames (`Canon EOS R8/` in the example). Apertura automatically identifies the available ISOs and their frames.

Select the ISOs you want to measure, tick **Measure dark current from this folder** if applicable and click **Next**. Once the measurement is complete, click **Save**.

[^/apertura/latest/add-camera/measure-your-camera.html#aavso-aperture]: AAVSO, *The AAVSO DSLR Observing Manual*, Version 1.4 (2016), [Section 2.4.2, “f-stop”, p. 23](<https://aavso.org/wp-content/uploads/2026/07/DSLR-English-1.4.pdf#page=23>).
