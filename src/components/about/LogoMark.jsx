// The peacock mark from src/assets/logo.svg (same paths), coloured by the theme: text colour + accent.
// Drawn in a 0 0 360 316 box.
export default function LogoMark(props) {
  return (
    <g className="logo-mark" transform="translate(-140 -70)" {...props}>
      <path d="M 148 345 L 216 317 L 369 333 L 218 370 Z" />
      <path d="M 169 238 L 234 240 L 374 326 L 208 289 Z" />
      <path d="M 229 158 L 287 181 L 381 318 L 242 215 Z" />
      <path className="logo-mark-accent" d="M 305 132 L 334 78 L 372 123 L 387 309 Z" />
      <path d="M 321 376 L 373 337 C 399 316 404 294 403 264 L 403 229 C 403 198 417 181 440 180 C 456 179 473 194 490 208 L 456 207 C 439 207 430 214 435 233 C 442 258 461 283 463 306 C 466 338 446 367 416 376 Z" />
      <path d="M 402 150 L 415 137 L 429 169 L 425 172 Z" />
      <path d="M 435 141 L 453 134 L 443 169 L 438 169 Z" />
    </g>
  );
}
