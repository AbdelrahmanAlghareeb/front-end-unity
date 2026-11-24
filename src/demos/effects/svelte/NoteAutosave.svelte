<script lang="ts">
  const KEY = 'fu-note-svelte';
  let note = $state(localStorage.getItem(KEY) ?? '');
  let status = $state('Saved');
  let firstRun = true;

  // Re-runs whenever `note` changes. The returned function runs before the
  // next run, so only the last keystroke in a 600 ms window is saved.
  $effect(() => {
    const text = note;
    if (firstRun) {
      firstRun = false; // $effect also runs on mount — skip that one
      return;
    }
    status = 'Typing…';
    const timer = setTimeout(() => {
      localStorage.setItem(KEY, text);
      status = `Saved at ${new Date().toLocaleTimeString()}`;
    }, 600);
    return () => clearTimeout(timer);
  });
</script>

<div class="field">
  <label for="svelte-note">Note about this contact</label>
  <textarea id="svelte-note" rows="3" bind:value={note}></textarea>
  <p class="hint">{status}</p>
</div>
