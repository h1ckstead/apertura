# Adding a camera

Before you can analyse your first observation, Apertura needs to know how your camera responds to light and how much noise it introduces into your measurements.

In **Mission Control**, click **Add** under **Camera profiles** and choose one of the three setup methods:

- **Measure with a connected camera** — let Apertura capture the frames over USB and characterise your camera (only for [supported Canon cameras](<https://h1ckstead.github.io/apertura/latest/add-camera/supported-cameras.html>)).
- **Measure from files** — let Apertura characterise your camera from RAW images you took yourself.
- **Enter measured values manually** — configure your camera using parameters you already know.

You do not need to characterise every ISO setting your camera supports. Start with the ones you use for photometry and add more later if you need them.

## Measuring with a connected camera

Connect your camera to the computer with a USB cable, select **Measure with a connected camera** and click **Next**. Apertura will guide you through capturing the frames and measure them for you. Follow the instructions in [How to measure your camera](<https://h1ckstead.github.io/apertura/latest/add-camera/measure-your-camera.html>) to prepare your setup.

[![Apertura capturing a response series with live plots of green response and camera temperature](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/cc-series-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/cc-series-dark.webp#only-dark>) [![Apertura capturing a response series with live plots of green response and camera temperature](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/cc-series-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/cc-series-light.webp#only-light>)

## Measuring from files

Follow the instructions in [How to measure your camera](<https://h1ckstead.github.io/apertura/latest/add-camera/measure-your-camera.html>) to prepare your characterisation frames. You can measure all the required camera parameters or just the ones you do not already know.

Select **Measure from files** and click **Next**.

[![Camera setup with measurement from existing files selected](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/ff-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/ff-dark.webp#only-dark>) [![Camera setup with measurement from existing files selected](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/ff-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/ff-light.webp#only-light>)

Click **Choose folder** and select the folder containing your characterisation frames. Apertura will automatically identify the available ISO settings and their response, bias and dark frames. Click **Next** to begin the measurement.

[![Response, bias and dark frames selected for camera characterisation](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-measure-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-measure-dark.webp#only-dark>) [![Response, bias and dark frames selected for camera characterisation](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-measure-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-measure-light.webp#only-light>)

Once the measurement is complete click **Save**.

See [Understanding camera parameters](<https://h1ckstead.github.io/apertura/latest/add-camera/understanding-camera-parameters.html>) for help interpreting your results and choosing a linearity limit.

## Manual setup

If you already know your camera's parameters, select **Enter measured values manually** and click **Next**.

[![Camera setup with manual entry of measured parameters selected](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/m-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/m-dark.webp#only-dark>) [![Camera setup with manual entry of measured parameters selected](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/m-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/m-light.webp#only-light>)

Choose the green channel you use for photometry and enter the camera's dark current in e⁻/pixel/s.

For each ISO setting, you will need to enter:

- **Gain** (e⁻/ADU).
- **Read noise** (e⁻).
- **Linearity limit** (ADU).

You can configure a common linearity limit for all ISOs using one of the following options:

- **Known linearity limit** — enter a known limit in ADU.
- **75% of clipping** — enter a known clipping value in ADU.
- **75% of nominal ADC maximum** — enter your camera's RAW bit depth.

If the common limit is unsuitable for a particular ISO, select **ISO-specific linearity limit** and configure a separate limit for that ISO.

Click **Add another ISO** to configure additional ISO settings.

[![Entering a camera’s measured parameters for each ISO setting](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-manual-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-manual-dark.webp#only-dark>) [![Entering a camera’s measured parameters for each ISO setting](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-manual-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-manual-light.webp#only-light>)

When you have entered all the required values, click **Save**.

## Choosing a green channel

Apertura supports three green modes for photometry: G1, G2 and Combined green. Combined green uses the average of the two green pixel values in each Bayer block. Choose the mode that corresponds to the green channel used to prepare your photometric images. When measuring from files, Apertura characterises all three modes, so you can switch between them later without repeating the measurements.

## Updating your camera profile

You can open your camera profile in **Mission Control** at any time to add more ISOs, repeat existing measurements or change the green mode and linearity limits. When measuring from files, Apertura selects only new ISOs by default, but you can also select previously measured ISOs if you wish to update their parameters. Since dark current is measured per camera rather than per ISO, there is no need to measure it again when adding another ISO. However, you may wish to do so if your observing temperatures change considerably.

Once your camera profile is ready, you can proceed to [Measuring stars with AstroImageJ](<https://h1ckstead.github.io/apertura/latest/measuring-stars-with-astroimagej.html>) or, if you have already prepared your measurement table, go straight to [Analysing an observation](<https://h1ckstead.github.io/apertura/latest/analysis/analyzing-an-observation.html>).
