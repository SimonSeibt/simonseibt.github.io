---
layout: post
title: Multimorphing (Paper@CGI2023)
date: 2023-12-21 10:10:00-0400
description: Efficient real-time rendering of open 3D and VR environments from a sparse set of images using our "multimorphing" approach.
tags: ComputerGraphics 3D-RealTimeRendering ImageBasedRendering ImageMorphing VirtualRealtiy
categories:
giscus_comments: false
related_posts: false
related_publications: 
thumbnail: assets/img/multimorphing/cgi2023.jpg
change_title: true
header_title: Multidimensional Image Morphing - Fast Image-based Rendering of Open 3D and VR Environments
change_keywords: true
paper_keywords: ICIP, Computer Graphics, 3D Real Time Rendering, Image Based Rendering, Image Morphing, Virtual Realtiy, Research
---
<hr>
<style>
table, td, th {
   border: none!important;
}
</style>

<center><h1><b>Multidimensional Image Morphing</b><br></h1><h4><b>Fast Image-based Rendering of Open 3D and VR Environments</b></h4></center>
<br>
<center><h3>CGI'2023</h3></center>
<center><h5>(Journal Track)</h5></center>
<br>
<center><h6>Simon Seibt<sup>1</sup>, Bastian Kuth<sup>2</sup>, Bartosz von Rymon Lipinski<sup>1</sup>, Thomas Chang<sup>1</sup> and Marc Erich Latoschik<sup>3</sup></h6></center>
<br>
<center><sup>1</sup> Game Tech Lab, Nuremberg Institute of Technology<br>
<sup>2</sup> Department of Computer Science, Coburg University of Applied Sciences and Arts<br>
<sup>3</sup> Human-Computer Interaction Group, University of Wuerzburg</center>
<br>
<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0">
        <div class="text-right">
            {% include figure.html path="assets/img/multimorphing/ibr_results1.jpg" class="img-fluid rounded z-depth-1"  width="400" zoomable=true %}
        </div>
    </div>
    <div class="col-sm mt-3 mt-md-0">
        <div class="text-left">
            {% include figure.html path="assets/img/multimorphing/ibr_results2.jpg" class="img-fluid rounded z-depth-1"  width="400" zoomable=true %}
        </div>
    </div>
</div>

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0">
        <div class="text-right">
            {% include figure.html path="assets/img/multimorphing/ibr_results3.jpg" class="img-fluid rounded z-depth-1" width="400" zoomable=true %}
        </div>
    </div>
    <div class="col-sm mt-3 mt-md-0">
        <div class="text-left">
            {% include figure.html path="assets/img/multimorphing/ibr_results4.jpg" class="img-fluid rounded z-depth-1" width="400" zoomable=true %}
        </div>
    </div>
</div>
<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0">
        <div class="text-center">
            {% include figure.html path="assets/img/multimorphing/ibr_results5.jpg" class="img-fluid rounded z-depth-1" width="400" zoomable=true %}
        </div>
    </div>
</div>

<center><p>Multi-morphing rendering results for the following image datasets:<br>"Farmland" (real scene), "Nature Walk" (real scene), "Living Room" (real scene), "Cave" (synthetic scene) and "Bistro" (synthetic scene).</p></center>
<br>
<center><h3><b>Abstract</b></h3></center>
<p style="text-align: justify;">The demand for interactive photorealistic 3D environments has increased in recent years and in various fields such as architecture, engineering and entertainment. Nevertheless, achieving a balance between quality and performance for high-performance 3D applications and Virtual Reality (VR) remains a challenge. This paper addresses this issue by revisiting and extending view interpolation for image-based rendering, enabling the exploration of spacious open environments in 3D and VR. Therefore, we introduce multi-morphing, a novel rendering method based on a spatial data structure of 2D image patches, called the image graph. With this approach, novel views can be rendered with up to six degrees of freedom using only a sparse set of views. The rendering process does not require 3D reconstruction of geometry, nor per-pixel depth information: All relevant data for output is extracted from local morphing cells of the image graph. Detection of parallax image regions during preprocessing reduces rendering artifacts by extrapolating image patches from adjacent cells in real-time. Additionally, a GPU-based solution to resolve exposure inconsistencies within a dataset is presented, enabling seamless transitions of brightness when moving between areas with varying light intensities. Experiments on multiple real-world and synthetic scenes demonstrate that the presented method achieves high ``VR-compatible'' frame rates, even on mid-range and legacy hardware, respectively.</p>
<br>
<center><h3><b>Paper</b></h3></center>
<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0">
        <div class="text-center">
            <a href="https://www.sciencedirect.com/science/article/pii/S2096579623000384">{% include figure.html path="assets/img/multimorphing/paper-cover-published.png" width="310" zoomable=false %}</a>
        </div>
    </div>
</div>
<br>
<center><h3><b>Pipelines</b></h3></center>
<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0">
        <div class="text-center">
            {% include figure.html path="assets/img/multimorphing/preprocessing.svg" width="420" zoomable=true %}
        </div>
    </div>
</div>
<center>UML-based activity diagram of the preprocessing pipeline.</center>
<br>
<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0">
        <div class="text-center">
            {% include figure.html path="assets/img/multimorphing/rendering.svg" width="750" zoomable=true %}
        </div>
    </div>
</div>
<center>UML-based activity diagram of the rendering pipeline.</center>
<br>
<center><h3><b>Visual Results</b></h3></center>
<center><h5><b>Demo Video</b></h5></center>
<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0">
        <div class="demo-video-player text-center">
            <video
                class="demo-video"
                aria-label="Multimorphing demo"
                width="640" height="360"
                controls controlslist="nofullscreen nodownload" playsinline preload="none"
                poster="{{ '/assets/img/multimorphing/multimorphing_demo-poster.jpg' | relative_url }}"
            >
                <source src="{{ '/assets/video/multimorphing_demo.mp4' | relative_url }}" type="video/mp4">
            </video>
            <div class="demo-video-controls" role="group" aria-label="Multimorphing video controls" hidden>
                <button type="button">Play</button>
                <input type="range" min="0" max="0" value="0" step="0.1" aria-label="Playback position" disabled>
                <span class="demo-video-time" aria-hidden="true">0:00 / –:––</span>
            </div>
            <p class="demo-video-status" role="status" hidden></p>
        </div>
    </div>
</div>
<script src="{{ '/assets/js/inline-demo-player.js' | relative_url | bust_file_cache }}" defer></script>
<br>
<center><h5><b>Visual comparisons</b></h5></center>
<div class="row mt-3 post-comparison-gallery">
    <div class="col-sm mt-3 mt-md-0">
    <div class="text-center">
        <center><p><b>Spixelwarp [1]</b></p></center>
        {% include figure.html path="assets/img/multimorphing/Bild1.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
        {% include figure.html path="assets/img/multimorphing/Bild6.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
        {% include figure.html path="assets/img/multimorphing/Bild11.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
        {% include figure.html path="assets/img/multimorphing/Bild16.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
    </div>
    </div>
    <div class="col-sm mt-3 mt-md-0">
    <div class="text-center">
        <center><p><b>Soft3D [2]</b></p></center>
        {% include figure.html path="assets/img/multimorphing/Bild2.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
        {% include figure.html path="assets/img/multimorphing/Bild7.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
        {% include figure.html path="assets/img/multimorphing/Bild12.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
        {% include figure.html path="assets/img/multimorphing/Bild17.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
    </div>
    </div>
    <div class="col-sm mt-3 mt-md-0">
    <div class="text-center">
        <center><p><b>Instant NGP [3]</b></p></center>
        {% include figure.html path="assets/img/multimorphing/Bild3.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
        {% include figure.html path="assets/img/multimorphing/Bild8.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
        {% include figure.html path="assets/img/multimorphing/Bild13.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
        {% include figure.html path="assets/img/multimorphing/Bild18.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
    </div>
    </div>
    <div class="col-sm mt-3 mt-md-0">
    <div class="text-center">
        <center><p><b>Nerfacto [4]</b></p></center>
        {% include figure.html path="assets/img/multimorphing/Bild4.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
        {% include figure.html path="assets/img/multimorphing/Bild9.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
        {% include figure.html path="assets/img/multimorphing/Bild14.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
        {% include figure.html path="assets/img/multimorphing/Bild19.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
    </div>
    </div>
        <div class="col-sm mt-3 mt-md-0">
    <div class="text-center">
        <center><p><b>Proposed</b></p></center>
        {% include figure.html path="assets/img/multimorphing/Bild5.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
        {% include figure.html path="assets/img/multimorphing/Bild10.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
        {% include figure.html path="assets/img/multimorphing/Bild15.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
        {% include figure.html path="assets/img/multimorphing/Bild20.jpg" class="img-fluid rounded z-depth-1" width="170" zoomable=true %}
    </div>
    </div>
</div>
<center>Visual comparisons of novel view generation for scenes: Farmland, Nature Walk, Livingroom and Cave</center>
<br>
<h3><b>BibTeX</b></h3>
>@article{Seibt2023Multimorphing,<br>
>  author = {Seibt, Simon and Kuth, Bastian and Von Rymon Lipinski, Bartosz and Chang, Thomas and Latoschik, Marc Erich},<br>
>  title = {Multidimensional Image Morphing - Fast Image-based Rendering of Open 3D and VR Environments},<br>
>  journal = {Virtual Reality & Intelligent Hardware (Proceedings of Computer Graphics International (CGI) 2023)},<br>
>  year = {2025},<br>
>}
{: .block-tip }
<br>
References

| :---| :------------------------------------------------------------------------------- | 
| [1] | Chaurasia G, Duchene S, Sorkine-Hornung O, Drettakis G. Depth synthesis and local warps for plausible image-based navigation. ACM Transactions on Graphics. 2013 June; 32:1–12.|
| [2] | Penner E, Zhang L. Soft 3D reconstruction for view synthesis. ACM Transactions on Graphics. 2017 November; 36:1–11.|
| [3] | Müller T, Evans A, Schied C, Keller A. Instant neural graphics primitives with a multiresolution hash encoding. ACM Transactions on Graphics. 2022 July; 41:1–15.|
| [4] | Tancik M, Weber E,Ng E, Li R, Yi B, Wang T, Kristoffersen A, Austin J, Salahi K, Ahuja A, Mcallister D, Kerr J, Kanazawa A. Nerfstudio: A Modular Framework for Neural Radiance Field Development. ACM Transactions on Graphics. 2021; 40:1–18.|
{: .post-references }
