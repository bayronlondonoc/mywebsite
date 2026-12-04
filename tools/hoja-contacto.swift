// Hoja de contacto: todas las fotos de una carpeta en una sola imagen, en
// cuadrícula y con el nombre de cada archivo debajo. Sirve para escoger y
// ordenar las fotos de una propiedad nueva sin abrirlas una por una.
//
// Solo Mac (usa ImageIO y AppKit). Se compila una vez y se usa así:
//   swiftc -O -sdk /Library/Developer/CommandLineTools/SDKs/MacOSX26.5.sdk \
//     -o /tmp/hoja-contacto tools/hoja-contacto.swift
//   /tmp/hoja-contacto salida.jpg <columnas> <ancho de cada foto> fotos...
import AppKit
import ImageIO

let a = CommandLine.arguments
guard a.count > 4, let cols = Int(a[2]), let tw = Int(a[3]) else {
    print("uso: hoja-contacto <salida.jpg> <columnas> <ancho> <foto>...")
    exit(1)
}
let files = Array(a.dropFirst(4))
let th = tw * 2 / 3
let rows = (files.count + cols - 1) / cols
let W = cols * tw, H = rows * (th + 18)

let ctx = CGContext(data: nil, width: W, height: H, bitsPerComponent: 8, bytesPerRow: 0,
                    space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
ctx.setFillColor(CGColor(gray: 1, alpha: 1))
ctx.fill(CGRect(x: 0, y: 0, width: W, height: H))
NSGraphicsContext.current = NSGraphicsContext(cgContext: ctx, flipped: false)

for (i, f) in files.enumerated() {
    guard let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: f) as CFURL, nil),
          let img = CGImageSourceCreateThumbnailAtIndex(src, 0, [
              kCGImageSourceCreateThumbnailFromImageAlways: true,
              kCGImageSourceCreateThumbnailWithTransform: true,
              kCGImageSourceThumbnailMaxPixelSize: tw * 2,
          ] as CFDictionary) else { continue }
    let col = i % cols, row = i / cols
    let y = H - (row + 1) * (th + 18)
    // Cabe en la celda sin deformarse.
    let s = min(Double(tw) / Double(img.width), Double(th) / Double(img.height))
    let w = Double(img.width) * s, h = Double(img.height) * s
    ctx.draw(img, in: CGRect(x: Double(col * tw) + (Double(tw) - w) / 2, y: Double(y + 18) + (Double(th) - h) / 2, width: w, height: h))
    let name = URL(fileURLWithPath: f).deletingPathExtension().lastPathComponent as NSString
    name.draw(at: CGPoint(x: col * tw + 4, y: y + 3),
              withAttributes: [.font: NSFont.boldSystemFont(ofSize: 12), .foregroundColor: NSColor.black])
}
let rep = NSBitmapImageRep(cgImage: ctx.makeImage()!)
try rep.representation(using: .jpeg, properties: [.compressionFactor: 0.85])!.write(to: URL(fileURLWithPath: a[1]))
print("hoja \(W)x\(H), \(files.count) fotos")
