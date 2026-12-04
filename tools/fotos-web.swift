// Versión web de las fotos de cámara: lado largo a <max> px, la orientación
// aplicada a los píxeles, colores en sRGB y JPEG a <calidad>, SIN los datos
// de la cámara (modelo, número de serie, fecha, GPS). Es la receta con que se
// subió la finca de Marinilla: 1600 px a 0.62 dejan cada foto en unos
// 350 KB, limpia al 100 %. Las fotos de WhatsApp no pasan por aquí: ya vienen
// livianas y sin datos, y se copian tal cual.
//
// Solo Mac (usa ImageIO). Se compila una vez y se usa así:
//   swiftc -O -sdk /Library/Developer/CommandLineTools/SDKs/MacOSX26.5.sdk \
//     -o /tmp/fotos-web tools/fotos-web.swift
//   /tmp/fotos-web 1600 0.62 entrada.jpg salida.jpg [entrada salida ...]
import Foundation
import ImageIO
import UniformTypeIdentifiers

let a = CommandLine.arguments
guard a.count >= 5, (a.count - 3) % 2 == 0, let maxSide = Int(a[1]), let quality = Double(a[2]) else {
    print("uso: fotos-web <max px> <calidad 0-1> <entrada> <salida> [<entrada> <salida> ...]")
    exit(1)
}
let srgb = CGColorSpace(name: CGColorSpace.sRGB)!

var i = 3
while i + 1 < a.count {
    let inURL = URL(fileURLWithPath: a[i]), outURL = URL(fileURLWithPath: a[i + 1])
    i += 2
    guard let src = CGImageSourceCreateWithURL(inURL as CFURL, nil),
          let thumb = CGImageSourceCreateThumbnailAtIndex(src, 0, [
              kCGImageSourceCreateThumbnailFromImageAlways: true,
              kCGImageSourceCreateThumbnailWithTransform: true,
              kCGImageSourceThumbnailMaxPixelSize: maxSide,
          ] as CFDictionary) else {
        print("FALLÓ \(inURL.lastPathComponent)"); exit(1)
    }
    // Se redibuja en sRGB para que todos los navegadores vean el mismo color.
    let ctx = CGContext(data: nil, width: thumb.width, height: thumb.height, bitsPerComponent: 8,
                        bytesPerRow: 0, space: srgb, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
    ctx.interpolationQuality = .high
    ctx.draw(thumb, in: CGRect(x: 0, y: 0, width: thumb.width, height: thumb.height))
    let img = ctx.makeImage()!
    guard let dest = CGImageDestinationCreateWithURL(outURL as CFURL, UTType.jpeg.identifier as CFString, 1, nil) else {
        print("FALLÓ al escribir \(outURL.path)"); exit(1)
    }
    CGImageDestinationAddImage(dest, img, [kCGImageDestinationLossyCompressionQuality: quality] as CFDictionary)
    guard CGImageDestinationFinalize(dest) else { print("FALLÓ al cerrar \(outURL.path)"); exit(1) }
    let size = (try? FileManager.default.attributesOfItem(atPath: outURL.path)[.size] as? Int) ?? 0
    print("\(outURL.lastPathComponent)  \(img.width)x\(img.height)  \(size / 1024) KB")
}
