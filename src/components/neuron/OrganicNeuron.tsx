import { Brain, CodeXml, Dna, FlaskConical, Workflow } from 'lucide-react'
import { useId } from 'react'
import { Link } from 'react-router'
import { domainDestination, domains } from '../../content/domains'

const icons = {
  'ai-ml': Brain,
  'bioinformatics-ml': Dna,
  software: CodeXml,
  robotics: Workflow,
  research: FlaskConical,
}

const branches = [
  { id: 'ai-ml', tip: [280, 81], path: 'M346 225C321 204 316 166 315 139C314 112 304 94 280 81C299 97 310 115 311 141C310 178 315 212 334 238Z' },
  { id: 'bioinformatics-ml', tip: [486, 105], path: 'M373 230C411 221 425 184 437 152C446 128 465 115 486 105C463 112 441 128 434 149C421 180 409 214 374 214Z' },
  { id: 'software', tip: [184, 264], path: 'M331 257C299 235 267 238 233 255C218 263 200 264 184 264C204 268 219 266 235 259C272 244 296 247 327 269Z' },
  { id: 'robotics', tip: [529, 307], path: 'M379 268C410 252 447 270 476 289C491 299 506 305 529 307C504 310 489 303 474 293C442 274 411 259 383 282Z' },
  { id: 'research', tip: [352, 437], path: 'M353 284C376 308 376 341 370 373C364 401 346 413 352 437C343 416 358 396 364 372C372 333 354 306 342 296Z' },
] as const

export function OrganicNeuron() {
  const pigment = useId()
  const cell = useId()

  return (
    <div className="neuron">
      <svg className="neuron-art" viewBox="0 0 700 520" aria-hidden="true">
        <defs>
          <radialGradient id={pigment} cx="48%" cy="48%" r="58%">
            <stop offset="0" className="neuron-soma-stop-0" />
            <stop offset=".36" className="neuron-soma-stop-1" />
            <stop offset=".76" className="neuron-soma-stop-2" />
            <stop offset="1" className="neuron-soma-stop-3" />
          </radialGradient>
          <linearGradient id={cell} x1="0" y1="0" x2=".9" y2="1" gradientUnits="objectBoundingBox">
            <stop className="neuron-cell-stop-0" />
            <stop offset="1" className="neuron-cell-stop-1" />
          </linearGradient>
        </defs>
        <ellipse className="neuron-guide" cx="354" cy="259" rx="138" ry="132" transform="rotate(-16 354 259)" />
        <g className="neuron-dendrites">
          <path className="dendrite-root" d="M330 242C286 254 263 236 239 205S210 162 173 151M317 161C315 124 338 115 349 95M414 202C440 166 468 177 491 185S525 189 542 177M344 280C313 285 291 315 271 337S223 376 186 369M433 274C457 285 461 305 466 325S484 352 497 365M366 365C383 387 383 404 377 419" />
          <path d="M243 211C217 190 196 205 177 194L159 180M224 185C217 163 221 150 206 133M202 161C186 156 178 143 165 138M318 141C325 119 348 128 368 109M337 117C343 105 333 94 335 81M476 180C499 177 510 167 521 149M517 187C534 192 551 198 567 192M276 331C269 355 252 376 228 391M230 368C208 355 185 351 161 356M209 370C187 374 173 386 164 397M469 331C487 330 496 337 509 345M477 347C489 368 484 382 507 392M378 414C376 429 385 436 386 452" />
          <path d="M211 145L195 124M173 191L150 200M345 102L356 78M505 175L530 166M527 193L540 209M249 372L244 389M192 379L183 393M491 367L512 372M379 428L368 446" />
          <circle cx="173" cy="151" r="2.5" /><circle cx="349" cy="95" r="2.5" />
          <circle cx="542" cy="177" r="3" /><circle cx="164" cy="397" r="3" />
          <circle cx="497" cy="365" r="2.5" /><circle cx="228" cy="391" r="2" />
          <circle cx="159" cy="180" r="2" /><circle cx="567" cy="192" r="2" />
        </g>
        {branches.map(({ id, path, tip: [cx, cy] }) => (
          <g key={id} className="neuron-branch" data-domain={id}>
            <path d={path} />
            <circle className="neuron-tip-halo" cx={cx} cy={cy} r="9" />
            <circle className="neuron-tip" cx={cx} cy={cy} r="4.8" />
          </g>
        ))}
        <path
          className="neuron-soma"
          fill={`url(#${pigment})`}
          d="M308 198C320 216 333 233 346 228C363 222 359 205 350 187C367 210 374 224 392 217C405 212 417 204 432 187C420 208 403 226 397 245C389 268 412 268 435 274C405 272 389 270 379 286C371 300 371 320 369 344C361 320 359 303 347 294C334 285 321 296 310 306L286 323C302 305 318 281 314 267C310 253 292 249 274 247C302 244 318 253 327 239C333 228 316 213 308 198Z"
        />
        <path className="neuron-cell-detail" stroke={`url(#${cell})`} d="M329 248C342 235 364 229 378 243C392 259 377 279 359 284C342 288 324 270 329 248Z" />
        <path className="neuron-cell-detail" stroke={`url(#${cell})`} d="M341 247C354 240 370 244 374 256C379 269 366 277 354 274C343 272 335 260 341 247Z" />
      </svg>
      <nav aria-label="Technical domains">
        <ul className="neuron-domains">
          {domains.map(({ id, label, summary }) => {
            const Icon = icons[id]
            return (
              <li key={id} data-domain={id}>
                <Link className="neuron-link" to={domainDestination(id)} aria-label={label}>
                  <Icon aria-hidden="true" size={29} strokeWidth={1.55} />
                  <span>
                    <strong>{label}</strong>
                    <span className="neuron-summary">{summary}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
