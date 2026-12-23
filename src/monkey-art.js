// Contours traced on the original sprite at 10 units per source pixel.
// Only the edges need rebuilding. Sample the painted interiors from the
// sixth frame, extending each pigment under its edge to avoid blurry halos.
const fur = [98,48,21], skin = [197,143,103], foot = [207,153,106];

function tile(sheet,x,y,w,h,px,py,resolution,layers){
  const source=document.createElement('canvas');
  source.width=w;
  source.height=h;
  const src=source.getContext('2d',{willReadFrequently:true});
  src.drawImage(sheet,3200+x,y,w,h,0,0,w,h);
  const original=src.getImageData(0,0,w,h).data;
  const ink=src.createImageData(w,h);
  const img=document.createElement('canvas');
  img.width=w*resolution;
  img.height=h*resolution;
  const ctx=img.getContext('2d');
  ctx.scale(resolution/10,resolution/10);
  ctx.imageSmoothingEnabled=true;
  ctx.imageSmoothingQuality='high';
  for(const [color,path,tolerance=15] of layers){
    // Throw out mixed edge pixels, not the grain and shading within a color.
    for(let i=0;i<original.length;i+=4){
      const difference=Math.max(Math.abs(original[i]-color[0]),
        Math.abs(original[i+1]-color[1]),Math.abs(original[i+2]-color[2]));
      const amount=Math.max(0,Math.min(1,2-difference/tolerance))*original[i+3]/255;
      for(let j=0;j<3;j++)ink.data[i+j]=color[j]+amount*(original[i+j]-color[j]);
      ink.data[i+3]=255;
    }
    src.putImageData(ink,0,0);
    ctx.save();
    ctx.clip(new Path2D(path));
    ctx.drawImage(source,0,0,w*10,h*10);
    ctx.restore();
  }
  return {img,x:x-px,y:y-py,w,h};
}

export function paintParts(sheet,resolution){
  const face=tile(sheet,217,250,100,88,264,293,resolution,[
    [fur,`M112 286 C151 135 258 66 391 63
      C526 52 677 112 751 218 C821 201 912 222 923 321
      C926 381 940 471 906 511 Q883 549 811 494
      C790 696 554 783 350 807 C239 817 138 783 102 698
      Q69 591 107 484 C40 425 21 319 112 286Z`],
    [skin,`M335 197 Q363 143 413 140
      C548 146 681 229 730 453 C757 574 739 663 603 721
      C517 757 380 803 268 804 C138 807 66 730 66 623
      Q67 543 108 478 C151 402 120 284 205 208
      C237 174 308 163 335 197Z
      M797 297 Q810 236 844 252 C910 276 867 360 885 439
      Q889 497 845 441 C798 403 839 373 808 340 Q789 321 797 297Z`,13],
    [[226,226,205],`M170 366 C168 326 200 292 238 292
      C278 290 312 319 311 373 C312 418 283 446 247 446
      C199 445 167 414 170 366Z
      M451 330 C447 291 476 263 518 261 C558 259 595 287 591 342
      C590 382 560 416 521 415 C482 414 452 378 451 330Z`,12],
    [[16,7,3],`M229 402 C228 382 243 368 264 369
      C283 369 301 382 299 407 C298 426 281 438 262 438
      C241 438 228 424 229 402Z
      M498 365 C497 343 511 327 534 327 C557 326 574 342 574 369
      C574 389 563 402 539 401 C518 400 498 389 498 365Z`,12],
    [[122,59,25],`M347 449 Q352 455 338 456 Q310 456 326 469
      Q329 479 310 474 C284 462 323 439 347 449Z
      M368 449 C390 438 430 434 423 447 Q418 470 370 472 Q355 469 368 449Z`,22],
    [[146,37,26],`M179 617 C197 582 263 638 364 627
      C460 623 528 566 564 564 Q595 563 570 616
      C523 708 434 766 335 742 C259 724 154 666 179 617Z`,24]
  ]);
  const trunk=tile(sheet,257,178,91,111,309,205,resolution,[
    [fur,`M217 317 C228 155 340 78 477 77
      C672 75 835 292 840 521 C853 721 758 858 583 964
      Q434 1053 266 978 L145 828
      C275 629 219 483 217 317Z`]
  ]);
  const curl=tile(sheet,170,113,139,82,300,190,resolution,[
    [[103,51,23],`M1259 756 C1236 633 1090 499 983 499
      C886 495 826 627 542 626 C349 623 60 531 65 345
      C64 194 228 57 404 59 C557 55 634 148 631 245
      C626 327 541 398 442 392 C373 391 332 326 358 273
      C379 234 436 241 438 286 Q439 334 481 322
      C597 280 574 140 400 138 C233 135 140 263 145 342
      C146 495 442 546 554 549 C780 550 840 420 979 420
      C1150 420 1312 596 1338 736 Q1310 784 1259 756Z`]
  ]);
  const palms=[
    tile(sheet,170,322,35,38,189,325,resolution,[
      [skin,`M146 22 L147 47 L164 15 L173 46 L189 28 L203 56 L215 32 L239 51
        C279 92 266 139 297 189 Q327 244 292 239
        L251 204 Q243 198 235 214 L175 319 C159 344 136 341 149 311
        L182 242 L131 300 C109 324 87 310 103 279 L143 205
        L90 268 C69 291 51 272 72 242 L103 172 L71 204 Q39 223 50 182
        C73 103 94 49 146 22Z`,16]
    ]),
    tile(sheet,375,351,35,40,383,357,resolution,[
      [[168,120,85],`M42 96 L62 70 L88 102 L89 62 L108 71 L108 41 L129 40
        Q177 50 213 93 L274 151 Q302 187 260 179 L204 140
        Q227 183 286 221 C319 241 298 264 266 245 Q206 214 167 165
        C189 221 248 251 270 273 C299 305 244 302 214 272 L140 210
        C162 257 213 287 246 314 Q276 351 225 335 Q186 324 120 252
        C55 190 44 175 42 96Z`,16]
    ])
  ];
  const feet=[
    tile(sheet,281,73,28,40,295,111,resolution,[
      [foot,`M85 382 C45 302 55 202 50 121 Q44 51 86 50
        Q106 32 133 48 Q161 49 182 77 Q242 66 215 136
        C144 252 224 347 190 396 L168 381 L157 391 L144 372 L136 387 L122 372 L108 390Z`,25]
    ]),
    tile(sheet,333,64,31,40,345,102,resolution,[
      [foot,`M64 392 C20 329 116 262 98 144 Q56 37 131 57
        Q148 41 175 48 Q205 32 224 66 Q272 66 244 137
        C232 250 190 306 160 389 L145 394 L134 375 L119 392 L102 378 L94 395Z`,25]
    ])
  ];
  return {face,trunk,curl,palms,feet};
}
