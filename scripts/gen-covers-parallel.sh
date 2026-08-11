#!/usr/bin/env bash
# Parallel cover generation — 3 at a time, robust.
set -u
cd /home/z/my-project/public/covers

declare -A JOBS=(
  [business_silicon_blueprint]="Professional book cover design for a business book titled 'The Silicon Blueprint'. Architectural blueprint aesthetic, deep charcoal background with cyan and gold technical line work of a microchip cityscape, refined serif title, premium hardcover, minimalist, no people, high resolution book cover"
  [memoir_echoes_of_a_life]="Literary memoir book cover titled 'Echoes of a Life'. Soft painterly composition, warm sepia and cream tones, a single figure silhouette walking through autumn light, subtle film grain, elegant serif title, premium hardcover, evocative and quiet, high resolution book cover"
  [scifi_aether_protocol]="Science fiction book cover titled 'The Aether Protocol'. Dramatic cosmic scene, swirling nebula in deep indigo and gold, a sleek orbital station silhouette, luminous data streams, cinematic, premium hardcover, bold modern serif title, high resolution book cover, no text artifacts"
  [scifi_stars_of_rebellion]="Science fiction fantasy book cover titled 'Stars of the Rebellion'. Epic space opera scene, distant twin moons over a desert rebellion camp, golden hour rim light, deep crimson and gold banner, cinematic, premium hardcover, elegant serif title, high resolution book cover"
  [mystery_midnight_verdict]="Mystery thriller book cover titled 'The Midnight Verdict'. Noir atmosphere, rain-streaked courthouse steps at night, single overhead lamp casting long shadow, deep teal and amber palette, moody, premium hardcover, refined serif title, high resolution book cover, no people faces"
  [health_vitality_protocol]="Wellness book cover titled 'The Vitality Protocol'. Clean modern design, soft sage green and warm cream, abstract botanical and molecular motifs intertwining, gentle sunrise gradient, premium hardcover, elegant serif title, high resolution book cover, no people"
  [selfhelp_habits_exceptional]="Self-improvement book cover titled 'Habits of the Exceptional'. Sophisticated minimalist composition, warm parchment background, a single gold geometric staircase ascending into light, refined serif title, premium hardcover, aspirational and calm, high resolution book cover"
  [romance_summer_siena]="Romance novel book cover titled 'A Summer in Siena'. Sun-drenched Tuscan hillside, terracotta and golden cream tones, rolling vineyards, soft watercolor wash, elegant italic serif title, premium hardcover, romantic and dreamy, high resolution book cover, no people faces"
  [historical_queens_shadow]="Historical fiction book cover titled 'The Queen's Shadow'. Regal Tudor atmosphere, dark velvet drapery, a single ornate golden crown in shadow, candlelight glow, deep burgundy and gold palette, premium hardcover, refined serif title, high resolution book cover, no people faces"
  [ya_academy_of_shadows]="Young adult fantasy book cover titled 'The Academy of Shadows'. Gothic boarding school at twilight, ivy-covered stone, glowing windows, mist, deep plum and gold palette, a single raven in flight, premium hardcover, bold serif title, high resolution book cover, no people faces"
  [literary_sound_of_silence]="Literary fiction book cover titled 'The Sound of Silence'. Minimalist contemplative composition, vast empty concert hall with a single chair under a shaft of light, muted cream and charcoal palette, elegant serif title, premium hardcover, high resolution book cover, no people"
)

gen_one() {
  local slug="$1"; local prompt="$2"
  local out="${slug}.png"
  if [ -f "$out" ] && [ -s "$out" ]; then echo "SKIP $out"; return 0; fi
  echo "GEN $out ..."
  z-ai image -p "$prompt" -o "$out" -s 768x1344 > "/tmp/gen_${slug}.log" 2>&1
  local rc=$?
  if [ $rc -eq 0 ] && [ -s "$out" ]; then
    echo "OK $out ($(stat -c%s "$out") bytes)"
  else
    echo "FAIL $out (rc=$rc)"; cat "/tmp/gen_${slug}.log" | tail -3
  fi
}

# Run 3 in parallel.
SLUGS=("${!JOBS[@]}")
i=0
while [ $i -lt ${#SLUGS[@]} ]; do
  pids=()
  for j in 0 1 2; do
    idx=$((i + j))
    [ $idx -ge ${#SLUGS[@]} ] && break
    slug="${SLUGS[$idx]}"
    gen_one "$slug" "${JOBS[$slug]}" &
    pids+=($!)
  done
  for p in "${pids[@]}"; do wait "$p"; done
  i=$((i + 3))
done

echo "DONE"
ls -la /home/z/my-project/public/covers/
