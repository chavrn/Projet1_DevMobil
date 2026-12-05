export function drawImageCentered(ctx, image, center, height) {
    if (!image.complete) return;

    const width = height * image.width / image.height;
    ctx.drawImage(image, center.x - width / 2, center.y - height / 2, width, height);
}