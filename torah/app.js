const passage = document.querySelector('#passage');
const status = document.querySelector('#status');
const scriptToggle = document.querySelector('#script-toggle');
const audioToggle = document.querySelector('#audio-toggle');
const editGroups = document.querySelector('#edit-groups');
const editorForm = document.querySelector('#group-editor-sign-in');
const editorPasscode = document.querySelector('#group-editor-passcode');
const editorHelp = document.querySelector('#group-editor-help');
const highlightSelection = document.querySelector('#highlight-selection');
const SUPABASE_URL = 'https://fgomaujsdblpzxhnnqrg.supabase.co';
const SUPABASE_KEY = 'sb_publishable_JOUqLZDnfGu_yCa6k6FVDQ_AYwpr72i';
const HIGHLIGHT_TABLE = 'tara_torah_highlight_groups_v1';
const RECORDING_TABLE = 'tara_torah_group_recordings_v1';
const RECORDING_BUCKET = 'tara-torah-group-recordings-v1';
// Keep the original Torah key so its saved groups continue to load.
const PASSAGE_KEY = passage.dataset.passageKey || 'exodus-8-1-15';
const isHaftarah = PASSAGE_KEY === 'ezekiel-28-25-29-1';
const PHRASE_PAUSE_SECONDS = 0.35;
const EDITOR_ID = 'bdfe3c81-3e96-4928-aa91-dc4ebabb7e87';
const EDITOR_EMAIL = 'esemmoc@gmail.com';

const FALLBACK_VERSES = [
  "וַיֹּ֣אמֶר יְהֹוָה֮ אֶל־מֹשֶׁה֒ אֱמֹ֣ר אֶֽל־אַהֲרֹ֗ן נְטֵ֤ה אֶת־יָדְךָ֙ בְּמַטֶּ֔ךָ עַ֨ל־הַנְּהָרֹ֔ת עַל־הַיְאֹרִ֖ים וְעַל־הָאֲגַמִּ֑ים וְהַ֥עַל אֶת־הַֽצְפַרְדְּעִ֖ים עַל־אֶ֥רֶץ מִצְרָֽיִם׃",
  "וַיֵּ֤ט אַהֲרֹן֙ אֶת־יָד֔וֹ עַ֖ל מֵימֵ֣י מִצְרָ֑יִם וַתַּ֙עַל֙ הַצְּפַרְדֵּ֔עַ וַתְּכַ֖ס אֶת־אֶ֥רֶץ מִצְרָֽיִם׃",
  "וַיַּֽעֲשׂוּ־כֵ֥ן הַֽחַרְטֻמִּ֖ים בְּלָטֵיהֶ֑ם וַיַּעֲל֥וּ אֶת־הַֽצְפַרְדְּעִ֖ים עַל־אֶ֥רֶץ מִצְרָֽיִם׃",
  "וַיִּקְרָ֨א פַרְעֹ֜ה לְמֹשֶׁ֣ה וּֽלְאַהֲרֹ֗ן וַיֹּ֙אמֶר֙ הַעְתִּ֣ירוּ אֶל־יְהֹוָ֔ה וְיָסֵר֙ הַֽצְפַרְדְּעִ֔ים מִמֶּ֖נִּי וּמֵֽעַמִּ֑י וַאֲשַׁלְּחָה֙ אֶת־הָעָ֔ם וְיִזְבְּח֖וּ לַיהֹוָֽה׃",
  "וַיֹּ֨אמֶר מֹשֶׁ֣ה לְפַרְעֹה֮ הִתְפָּאֵ֣ר עָלַי֒ לְמָתַ֣י ׀ אַעְתִּ֣יר לְךָ֗ וְלַעֲבָדֶ֙יךָ֙ וּֽלְעַמְּךָ֔ לְהַכְרִית֙ הַֽצְפַרְדְּעִ֔ים מִמְּךָ֖ וּמִבָּתֶּ֑יךָ רַ֥ק בַּיְאֹ֖ר תִּשָּׁאַֽרְנָה׃",
  "וַיֹּ֖אמֶר לְמָחָ֑ר וַיֹּ֙אמֶר֙ כִּדְבָ֣רְךָ֔ לְמַ֣עַן תֵּדַ֔ע כִּי־אֵ֖ין כַּיהֹוָ֥ה אֱלֹהֵֽינוּ׃",
  "וְסָר֣וּ הַֽצְפַרְדְּעִ֗ים מִמְּךָ֙ וּמִבָּ֣תֶּ֔יךָ וּמֵעֲבָדֶ֖יךָ וּמֵעַמֶּ֑ךָ רַ֥ק בַּיְאֹ֖ר תִּשָּׁאַֽרְנָה׃",
  "וַיֵּצֵ֥א מֹשֶׁ֛ה וְאַהֲרֹ֖ן מֵעִ֣ם פַּרְעֹ֑ה וַיִּצְעַ֤ק מֹשֶׁה֙ אֶל־יְהֹוָ֔ה עַל־דְּבַ֥ר הַֽצְפַרְדְּעִ֖ים אֲשֶׁר־שָׂ֥ם לְפַרְעֹֽה׃",
  "וַיַּ֥עַשׂ יְהֹוָ֖ה כִּדְבַ֣ר מֹשֶׁ֑ה וַיָּמֻ֙תוּ֙ הַֽצְפַרְדְּעִ֔ים מִן־הַבָּתִּ֥ים מִן־הַחֲצֵרֹ֖ת וּמִן־הַשָּׂדֹֽת׃",
  "וַיִּצְבְּר֥וּ אֹתָ֖ם חֳמָרִ֣ם חֳמָרִ֑ם וַתִּבְאַ֖שׁ הָאָֽרֶץ׃",
  "וַיַּ֣רְא פַּרְעֹ֗ה כִּ֤י הָֽיְתָה֙ הָֽרְוָחָ֔ה וְהַכְבֵּד֙ אֶת־לִבּ֔וֹ וְלֹ֥א שָׁמַ֖ע אֲלֵהֶ֑ם כַּאֲשֶׁ֖ר דִּבֶּ֥ר יְהֹוָֽה׃ {ס}",
  "וַיֹּ֣אמֶר יְהֹוָה֮ אֶל־מֹשֶׁה֒ אֱמֹר֙ אֶֽל־אַהֲרֹ֔ן נְטֵ֣ה אֶֽת־מַטְּךָ֔ וְהַ֖ךְ אֶת־עֲפַ֣ר הָאָ֑רֶץ וְהָיָ֥ה לְכִנִּ֖ם בְּכׇל־אֶ֥רֶץ מִצְרָֽיִם׃",
  "וַיַּֽעֲשׂוּ־כֵ֗ן וַיֵּט֩ אַהֲרֹ֨ן אֶת־יָד֤וֹ בְמַטֵּ֙הוּ֙ וַיַּךְ֙ אֶת־עֲפַ֣ר הָאָ֔רֶץ וַתְּהִי֙ הַכִּנָּ֔ם בָּאָדָ֖ם וּבַבְּהֵמָ֑ה כׇּל־עֲפַ֥ר הָאָ֛רֶץ הָיָ֥ה כִנִּ֖ים בְּכׇל־אֶ֥רֶץ מִצְרָֽיִם׃",
  "וַיַּעֲשׂוּ־כֵ֨ן הַחַרְטֻמִּ֧ים בְּלָטֵיהֶ֛ם לְהוֹצִ֥יא אֶת־הַכִּנִּ֖ים וְלֹ֣א יָכֹ֑לוּ וַתְּהִי֙ הַכִּנָּ֔ם בָּאָדָ֖ם וּבַבְּהֵמָֽה׃",
  "וַיֹּאמְר֤וּ הַֽחַרְטֻמִּם֙ אֶל־פַּרְעֹ֔ה אֶצְבַּ֥ע אֱלֹהִ֖ים הִ֑וא וַיֶּחֱזַ֤ק לֵב־פַּרְעֹה֙ וְלֹֽא־שָׁמַ֣ע אֲלֵהֶ֔ם כַּאֲשֶׁ֖ר דִּבֶּ֥ר יְהֹוָֽה׃ {ס}",
  "וַיֹּ֨אמֶר יְהֹוָ֜ה אֶל־מֹשֶׁ֗ה הַשְׁכֵּ֤ם בַּבֹּ֙קֶר֙ וְהִתְיַצֵּב֙ לִפְנֵ֣י פַרְעֹ֔ה הִנֵּ֖ה יוֹצֵ֣א הַמָּ֑יְמָה וְאָמַרְתָּ֣ אֵלָ֗יו כֹּ֚ה אָמַ֣ר יְהֹוָ֔ה שַׁלַּ֥ח עַמִּ֖י וְיַֽעַבְדֻֽנִי׃",
  "כִּ֣י אִם־אֵינְךָ֮ מְשַׁלֵּ֣חַ אֶת־עַמִּי֒ הִנְנִי֩ מַשְׁלִ֨יחַ בְּךָ֜ וּבַעֲבָדֶ֧יךָ וּֽבְעַמְּךָ֛ וּבְבָתֶּ֖יךָ אֶת־הֶעָרֹ֑ב וּמָ֨לְא֜וּ בָּתֵּ֤י מִצְרַ֙יִם֙ אֶת־הֶ֣עָרֹ֔ב וְגַ֥ם הָאֲדָמָ֖ה אֲשֶׁר־הֵ֥ם עָלֶֽיהָ׃",
  "וְהִפְלֵיתִי֩ בַיּ֨וֹם הַה֜וּא אֶת־אֶ֣רֶץ גֹּ֗שֶׁן אֲשֶׁ֤ר עַמִּי֙ עֹמֵ֣ד עָלֶ֔יהָ לְבִלְתִּ֥י הֱיֽוֹת־שָׁ֖ם עָרֹ֑ב לְמַ֣עַן תֵּדַ֔ע כִּ֛י אֲנִ֥י יְהֹוָ֖ה בְּקֶ֥רֶב הָאָֽרֶץ׃"
];

const audioByVerse = new Map();
let activeVerse = null;
let activePlaylist = null;
let sourceVerses = isHaftarah ? [] : FALLBACK_VERSES.map(he => ({ he }));
let scriptMode = false;
let audioEnabled = true;
let editorClient;
let editingGroups = false;
let editingHighlight = false;
let openingMicrophone = false;
const HIGHLIGHT_STORAGE_KEY = isHaftarah ? 'tara-haftarah-highlights-v1' : 'tara-torah-highlights-v1';
let highlights = loadHighlights();
let highlightsReady = false;
const recordings = new Map();
let activeRecorder = null;
let playbackAudioContext = null;
let hoveredGroupAudio = null;
let hoveredGroupId = null;
const ALIYAH_HEADINGS = new Map([[1, 'Aliyah 1 · 1–3'], [4, 'Aliyah 2 · 4–6'], [7, 'Aliyah 3 · 7–9'], [10, 'Aliyah 4 · 10–12'], [13, 'Aliyah 5 · 13–15'], [16, 'Aliyah 6 · 16–18']]);

function findRecording(value, verseNumber) {
  const candidates = [];

  function visit(item) {
    if (!item || typeof item !== 'object') return;
    const strings = Object.values(item).filter(child => typeof child === 'string');
    const url = strings.find(child => /\.(mp3|m4a|ogg|wav)(?:[?#]|$)/i.test(child));
    if (url) {
      const description = JSON.stringify(item);
      const exactRef = new RegExp(`Exodus(?:\\.| )8(?:\\.|:)${verseNumber}(?!\\d)`, 'i');
      candidates.push({
        url,
        start: Number(item.start_time ?? item.startTime ?? item.start ?? 0),
        end: Number(item.end_time ?? item.endTime ?? item.end ?? 0),
        score: exactRef.test(description) ? 1 : 0
      });
    }
    Object.values(item).forEach(visit);
  }

  visit(value);
  candidates.sort((a, b) => b.score - a.score);
  return candidates[0] || null;
}

function stripHtml(value) {
  const template = document.createElement('template');
  template.innerHTML = value;
  return template.content.textContent.trim();
}

function loadHighlights() {
  try {
    const saved = JSON.parse(localStorage.getItem(HIGHLIGHT_STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function supabaseHeaders(extra = {}) {
  return {
    apikey: SUPABASE_KEY,
    'Content-Type': 'application/json',
    ...extra
  };
}

function highlightForWord(verse, wordIndex) {
  return highlights.find(item => item.verse === verse && wordIndex >= item.start && wordIndex <= item.end);
}

async function loadRemoteHighlights(editorHeaders) {
  const locallySaved = loadHighlights();
  try {
    if (editorHeaders && locallySaved.length) {
      const migrationRows = locallySaved.map(item => ({
        passage_key: PASSAGE_KEY,
        verse: item.verse,
        start_word: item.start,
        end_word: item.end,
        color: item.color
      }));
      const migrationResponse = await fetch(`${SUPABASE_URL}/rest/v1/${HIGHLIGHT_TABLE}?on_conflict=passage_key,verse,start_word,end_word`, {
        method: 'POST',
        headers: { ...editorHeaders, Prefer: 'resolution=ignore-duplicates' },
        body: JSON.stringify(migrationRows)
      });
      if (!migrationResponse.ok) throw new Error('Local highlight migration failed');
      localStorage.removeItem(HIGHLIGHT_STORAGE_KEY);
    }

    const response = await fetch(`${SUPABASE_URL}/rest/v1/${HIGHLIGHT_TABLE}?passage_key=eq.${PASSAGE_KEY}&select=id,verse,start_word,end_word,color&order=id.asc`, {
      headers: supabaseHeaders()
    });
    if (!response.ok) throw new Error('Highlight request failed');
    highlights = (await response.json()).map(item => ({
      id: item.id,
      verse: item.verse,
      start: item.start_word,
      end: item.end_word,
      color: item.color
    }));
    await loadRecordings();
    highlightsReady = true;
    updateDisplay();
    return true;
  } catch (error) {
    status.textContent = 'Saved highlights could not be loaded. You can still read the passage.';
    return false;
  }
}

async function loadRecordings() {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${RECORDING_TABLE}?select=highlight_group_id,object_path,mime_type,byte_size,updated_at`, {
    headers: supabaseHeaders()
  });
  if (!response.ok) throw new Error('Recording request failed');
  recordings.clear();
  (await response.json()).forEach(item => recordings.set(item.highlight_group_id, item));
}

function recordingUrl(objectPath) {
  return `${SUPABASE_URL}/storage/v1/object/public/${RECORDING_BUCKET}/${objectPath}`;
}

function currentRecordingUrl(recording) {
  return `${recordingUrl(recording.object_path)}?v=${encodeURIComponent(recording.updated_at || recording.byte_size)}`;
}

function preferredRecordingType() {
  const types = ['audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/mp4'];
  return types.find(type => MediaRecorder.isTypeSupported(type)) || '';
}

function recordingExtension(mimeType) {
  if (mimeType.includes('ogg')) return 'ogg';
  if (mimeType.includes('mp4')) return 'mp4';
  return 'webm';
}

async function uploadRecording(groupId, blob) {
  if (!blob.size) throw new Error('No audio was recorded');
  const headers = await groupEditorHeaders();
  const mimeType = blob.type.split(';')[0] || 'audio/webm';
  const previousRecording = recordings.get(groupId);
  const objectPath = `groups/${groupId}-${crypto.randomUUID()}.${recordingExtension(mimeType)}`;
  const uploadResponse = await fetch(`${SUPABASE_URL}/storage/v1/object/${RECORDING_BUCKET}/${objectPath}`, {
    method: 'POST',
    headers: {
      ...headers,
      'Content-Type': mimeType
    },
    body: blob
  });
  if (!uploadResponse.ok) throw new Error('Audio upload failed');

  const metadataResponse = await fetch(`${SUPABASE_URL}/rest/v1/${RECORDING_TABLE}?on_conflict=highlight_group_id`, {
    method: 'POST',
    headers: { ...headers, Prefer: 'resolution=merge-duplicates,return=representation' },
    body: JSON.stringify({
      highlight_group_id: groupId,
      object_path: objectPath,
      mime_type: mimeType,
      byte_size: blob.size,
      updated_at: new Date().toISOString()
    })
  });
  if (!metadataResponse.ok) throw new Error('Recording metadata save failed');
  const [saved] = await metadataResponse.json();
  recordings.set(groupId, saved);
  if (previousRecording) await removeGroupAudio([previousRecording.object_path]);
}

async function removeGroupAudio(paths) {
  if (paths.length) {
    try {
      await editorClient.storage.from(RECORDING_BUCKET).remove(paths);
    } catch (error) {
      // Playback uses the saved metadata even if storage cleanup is unavailable.
    }
  }
}

async function toggleGroupRecording(button) {
  if (openingMicrophone || !editingGroups) return;
  if (window.passageRecordingBusy) {
    status.textContent = 'Stop the passage recording before recording a group.';
    return;
  }
  if (!highlightsReady) {
    status.textContent = 'Please wait for saved groups to finish loading.';
    return;
  }
  const groupId = Number(button.dataset.groupId);
  if (activeRecorder) {
    if (activeRecorder.groupId !== groupId) {
      status.textContent = 'Stop the current recording before starting another group.';
      return;
    }
    if (activeRecorder.recorder.state !== 'inactive') activeRecorder.recorder.stop();
    return;
  }

  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
    status.textContent = 'Audio recording is not supported in this browser.';
    return;
  }

  if (editingHighlight) return;
  openingMicrophone = true;
  stopHoveredGroup();
  stopRecordedVerse();
  let stream;
  try {
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          sampleRate: { ideal: 48000 },
          channelCount: { ideal: 1 },
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false
        }
      });
    } catch (error) {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    }
    const mimeType = preferredRecordingType();
    let recorder;
    try {
      recorder = new MediaRecorder(stream, {
        ...(mimeType ? { mimeType } : {}),
        audioBitsPerSecond: 256000
      });
    } catch (error) {
      recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
    }
    const chunks = [];
    recorder.ondataavailable = event => {
      if (event.data.size) chunks.push(event.data);
    };
    recorder.onstop = async () => {
      stream.getTracks().forEach(track => track.stop());
      button.disabled = true;
      button.textContent = '↑';
      status.textContent = `Saving recording for group ${groupId}…`;
      try {
        const blob = new Blob(chunks, { type: recorder.mimeType || mimeType || 'audio/webm' });
        await uploadRecording(groupId, blob);
        status.textContent = `Recording saved for group ${groupId}.`;
      } catch (error) {
        status.textContent = 'The recording could not be saved. Please record this group again.';
      } finally {
        activeRecorder = null;
        updateDisplay();
      }
    };
    recorder.start(1000);
    activeRecorder = { groupId, recorder };
    button.classList.add('recording');
    button.textContent = '■';
    button.setAttribute('aria-label', `Stop recording group ${groupId}`);
    status.textContent = `Recording group ${groupId} in high quality. Select stop when finished.`;
  } catch (error) {
    stream?.getTracks().forEach(track => track.stop());
    status.textContent = 'Microphone access is required to record this group.';
  } finally {
    openingMicrophone = false;
  }
}

function stopHoveredGroup() {
  if (hoveredGroupAudio) {
    hoveredGroupAudio.pause();
    hoveredGroupAudio.src = '';
  }
  hoveredGroupAudio = null;
  hoveredGroupId = null;
  if (!activePlaylist) setPlayingGroup(null);
}

function playHoveredGroup(groupId) {
  if (window.passageRecordingBusy || activeRecorder || openingMicrophone || !audioEnabled) return;
  if (hoveredGroupId === groupId) return;
  stopRecordedVerse();
  stopHoveredGroup();
  const recording = recordings.get(groupId);
  if (!recording) return;

  const audio = new Audio(currentRecordingUrl(recording));
  hoveredGroupId = groupId;
  hoveredGroupAudio = audio;
  setPlayingGroup(groupId);
  status.textContent = `Playing highlighted group ${groupId}.`;
  audio.onended = () => {
    if (hoveredGroupAudio !== audio) return;
    hoveredGroupAudio = null;
    hoveredGroupId = null;
    setPlayingGroup(null);
  };
  audio.onerror = () => {
    if (hoveredGroupAudio !== audio) return;
    stopHoveredGroup();
    status.textContent = 'The saved group recording could not be played.';
  };
  audio.play().catch(() => {
    if (hoveredGroupAudio !== audio) return;
    stopHoveredGroup();
  });
}

function displayText(text) {
  if (scriptMode) return text.normalize('NFD').replace(/[\u0591-\u05BD\u05BF-\u05C7]/g, '');
  return text.replace(/[\u0591-\u05AF]/g, '');
}

function updateDisplay() {
  if (scriptMode && audioEnabled) setAudioEnabled(false);
  document.body.classList.toggle('script-mode', scriptMode);
  editGroups.classList.toggle('active', editingGroups);
  editGroups.setAttribute('aria-pressed', String(editingGroups));
  editGroups.textContent = editingGroups ? 'Done editing' : 'Edit highlights';
  editGroups.disabled = scriptMode;
  editorHelp.hidden = !editingGroups || scriptMode;
  scriptToggle?.classList.toggle('active', scriptMode);
  scriptToggle?.setAttribute('aria-pressed', String(scriptMode));
  audioToggle.disabled = scriptMode;
  renderVerses(sourceVerses);
}

function renderVerses(verses) {
  passage.replaceChildren();
  verses.forEach(({ chapter, verse, he }, index) => {
    const number = index + 1;
    const headingText = chapter
      ? chapter !== verses[index - 1]?.chapter && `Ezekiel ${chapter}`
      : ALIYAH_HEADINGS.get(number);
    if (headingText) {
      const heading = document.createElement('h2');
      heading.className = 'aliyah-heading';
      heading.textContent = headingText;
      passage.append(heading);
    }
    const row = document.createElement('div');
    row.className = 'verse-row';
    row.dir = 'rtl';
    const reference = chapter ? `${chapter}:${verse}` : String(number);
    row.dataset.reference = reference;

    const button = document.createElement('button');
    button.className = 'verse-number';
    button.type = 'button';
    button.textContent = verse ?? number;
    button.dataset.verse = number;
    button.setAttribute('aria-label', `Play all saved group recordings for verse ${reference}`);

    const words = document.createElement('span');
    words.className = 'verse-line';
    words.lang = 'he';
    words.dataset.verse = number;

    const displayedText = displayText(he);
    const tokens = displayedText.trim().split(/\s+/);
    tokens.forEach((token, wordIndex) => {
      const word = document.createElement('span');
      word.className = 'word';
      word.dataset.word = wordIndex;
      word.textContent = token;
      const highlight = highlightForWord(number, wordIndex);
      if (highlight) {
        word.classList.add(`highlight-${highlight.color}`);
        word.dataset.groupId = highlight.id;
      }
      words.append(word);

      if (wordIndex < tokens.length - 1) {
        const space = document.createElement('span');
        space.className = 'word-space';
        space.textContent = ' ';
        const nextHighlight = highlightForWord(number, wordIndex + 1);
        if (highlight && nextHighlight === highlight) {
          space.classList.add(`highlight-${highlight.color}`);
          space.dataset.groupId = highlight.id;
        }
        words.append(space);
      }

      if (editingGroups && !scriptMode && highlight && wordIndex === highlight.end) {
        const controls = document.createElement('span');
        controls.className = 'group-audio-controls';

        const recordButton = document.createElement('button');
        recordButton.type = 'button';
        recordButton.className = 'group-audio-button record-group';
        recordButton.dataset.groupId = highlight.id;
        recordButton.textContent = '●';
        recordButton.setAttribute('aria-label', `${recordings.has(highlight.id) ? 'Re-record' : 'Record'} highlighted group ${highlight.id}`);
        recordButton.title = recordings.has(highlight.id) ? 'Re-record this group' : 'Record this group';
        controls.append(recordButton);
        words.append(controls);
      }
    });

    row.append(button, words);
    passage.append(row);
  });
}

async function loadPointedText() {
  try {
    const response = await fetch('verses.json');
    if (!response.ok) throw new Error('Text request failed');
    const data = await response.json();
    if (isHaftarah) {
      if (!Array.isArray(data) || data.length !== 3 || data.some(item => typeof item?.he !== 'string')) {
        throw new Error('Unexpected Haftarah passage');
      }
      sourceVerses = data;
    } else {
      if (!Array.isArray(data.he) || data.he.length !== FALLBACK_VERSES.length) throw new Error('Unexpected Torah passage');
      sourceVerses = data.he.map(he => ({ he: stripHtml(he) }));
    }
    updateDisplay();
  } catch (error) {
    if (isHaftarah) status.textContent = 'The Haftarah could not be loaded. Please refresh to try again.';
  }
}

function resetActiveVerse() {
  if (!activeVerse) return;
  activeVerse.audio.pause();
  activeVerse.audio.ontimeupdate = null;
  activeVerse.button.classList.remove('playing');
  activeVerse.button.textContent = activeVerse.number;
  activeVerse = null;
}

function stopRecordedVerse(message = '') {
  if (!activePlaylist) return;
  activePlaylist.sources?.forEach(source => {
    try { source.stop(); } catch (error) { /* The source may already have ended. */ }
  });
  activePlaylist.timers?.forEach(clearTimeout);
  activePlaylist.finishCurrent?.();
  activePlaylist.button.classList.remove('playing');
  activePlaylist.button.textContent = activePlaylist.buttonLabel;
  setPlayingGroup(null);
  activePlaylist = null;
  if (message) status.textContent = message;
}

function setPlayingGroup(groupId) {
  passage.querySelectorAll('.word.audio-active, .word-space.audio-active').forEach(element => element.classList.remove('audio-active'));
  if (!groupId) return;
  passage.querySelectorAll(`[data-group-id="${groupId}"]`).forEach(element => element.classList.add('audio-active'));
}

function speechBounds(buffer) {
  const windowSize = Math.max(1, Math.floor(buffer.sampleRate * .01));
  const totalWindows = Math.ceil(buffer.length / windowSize);
  const levels = [];
  for (let windowIndex = 0; windowIndex < totalWindows; windowIndex += 1) {
    const start = windowIndex * windowSize;
    const end = Math.min(start + windowSize, buffer.length);
    let sumSquares = 0;
    let sampleCount = 0;
    for (let channel = 0; channel < buffer.numberOfChannels; channel += 1) {
      const samples = buffer.getChannelData(channel);
      for (let index = start; index < end; index += 1) {
        sumSquares += samples[index] * samples[index];
        sampleCount += 1;
      }
    }
    levels.push(Math.sqrt(sumSquares / sampleCount));
  }

  const threshold = Math.max(.003, Math.max(...levels) * .035);
  const firstWindow = levels.findIndex(level => level >= threshold);
  if (firstWindow < 0) return { start: 0, duration: buffer.duration };
  const lastWindow = levels.findLastIndex(level => level >= threshold);
  const start = Math.max(0, (firstWindow * windowSize / buffer.sampleRate) - .06);
  const end = Math.min(buffer.duration, ((lastWindow + 1) * windowSize / buffer.sampleRate) + .06);
  return { start, duration: Math.max(.1, end - start) };
}

async function prepareGroupAudio(group, audioContext) {
  const recording = recordings.get(group.id);
  const response = await fetch(currentRecordingUrl(recording));
  if (!response.ok) throw new Error('Recording download failed');
  const buffer = await audioContext.decodeAudioData(await response.arrayBuffer());
  return { group, buffer, ...speechBounds(buffer) };
}

async function playRecordedVerse(button) {
  if (window.passageRecordingBusy || activeRecorder || openingMicrophone || !audioEnabled) return;
  const number = Number(button.dataset.verse);
  const reference = button.closest('.verse-row').dataset.reference;
  if (activePlaylist?.number === number) {
    stopRecordedVerse(`Verse ${reference} playback stopped.`);
    return;
  }

  stopRecordedVerse();
  stopHoveredGroup();
  resetActiveVerse();
  const groups = highlights
    .filter(group => group.verse === number && recordings.has(group.id))
    .sort((a, b) => a.start - b.start);

  if (!groups.length) {
    status.textContent = `Verse ${reference} has no saved group recordings.`;
    return;
  }

  const token = Symbol('verse-playlist');
  activePlaylist = { number, button, buttonLabel: button.textContent, token, sources: [], timers: [], finishCurrent: null };
  button.classList.add('playing');
  button.textContent = '■';

  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!playbackAudioContext) {
      try {
        playbackAudioContext = new AudioContextClass({ sampleRate: 48000 });
      } catch (error) {
        playbackAudioContext = new AudioContextClass();
      }
    }
    await playbackAudioContext.resume();
    status.textContent = `Preparing verse ${reference}…`;
    const prepared = await Promise.all(groups.map(group => prepareGroupAudio(group, playbackAudioContext)));
    if (activePlaylist?.token !== token) return;

    let startAt = playbackAudioContext.currentTime + .08;
    const finished = new Promise(resolve => { activePlaylist.finishCurrent = resolve; });
    prepared.forEach((clip, index) => {
      const source = playbackAudioContext.createBufferSource();
      source.buffer = clip.buffer;
      source.connect(playbackAudioContext.destination);
      source.start(startAt, clip.start, clip.duration);
      activePlaylist.sources.push(source);
      const delay = Math.max(0, (startAt - playbackAudioContext.currentTime) * 1000);
      activePlaylist.timers.push(setTimeout(() => {
        if (activePlaylist?.token !== token) return;
        setPlayingGroup(clip.group.id);
        status.textContent = `Playing verse ${reference}: group ${index + 1} of ${groups.length}.`;
      }, delay));
      if (index === prepared.length - 1) source.onended = activePlaylist.finishCurrent;
      startAt += clip.duration + PHRASE_PAUSE_SECONDS;
    });
    await finished;

    if (activePlaylist?.token === token) {
      stopRecordedVerse(`Verse ${reference} complete.`);
    }
  } catch (error) {
    if (activePlaylist?.token === token) {
      stopRecordedVerse(`A saved recording in verse ${reference} could not be played.`);
    }
  }
}

async function playVerse(button) {
  const number = Number(button.dataset.verse);
  if (activeVerse?.number === number && !activeVerse.audio.paused) {
    resetActiveVerse();
    status.textContent = `Verse ${number} paused.`;
    return;
  }

  resetActiveVerse();
  status.textContent = `Loading verse ${number}…`;
  button.disabled = true;

  try {
    let audio = audioByVerse.get(number);
    if (!audio) {
      const response = await fetch(`https://www.sefaria.org/api/related/Exodus.8.${number}?with_sheet_links=0`);
      if (!response.ok) throw new Error('Recording request failed');
      const recording = findRecording(await response.json(), number);
      if (!recording) throw new Error('Recording not found');
      audio = new Audio(recording.url);
      audio.clipStart = recording.start;
      audio.clipEnd = recording.end;
      audio.preload = 'auto';
      audioByVerse.set(number, audio);
    }

    activeVerse = { number, audio, button };
    button.classList.add('playing');
    button.textContent = '■';
    audio.currentTime = audio.clipStart || 0;
    audio.ontimeupdate = () => {
      if (audio.clipEnd > audio.clipStart && audio.currentTime >= audio.clipEnd) {
        audio.pause();
        audio.dispatchEvent(new Event('ended'));
      }
    };
    audio.onended = () => {
      if (activeVerse?.audio !== audio) return;
      resetActiveVerse();
      status.textContent = `Verse ${number} complete.`;
    };
    await audio.play();
    status.textContent = `Playing verse ${number}.`;
  } catch (error) {
    resetActiveVerse();
    status.innerHTML = `Verse ${number} could not be loaded here. <a href="https://www.sefaria.org/Exodus.8.${number}?lang=bi&with=Torah%20Readings" target="_blank" rel="noopener">Listen on Sefaria</a>.`;
  } finally {
    button.disabled = false;
  }
}

passage.addEventListener('click', event => {
  const recordButton = event.target.closest('.record-group');
  if (recordButton) {
    toggleGroupRecording(recordButton);
    return;
  }
  const button = event.target.closest('.verse-number');
  if (button && audioEnabled) playRecordedVerse(button);
});

passage.addEventListener('mouseover', event => {
  if (editingGroups) return;
  const target = event.target.closest('.word[data-group-id], .word-space[data-group-id]');
  if (!target || !passage.contains(target)) return;
  playHoveredGroup(Number(target.dataset.groupId));
});

passage.addEventListener('mouseout', event => {
  const target = event.target.closest('.word[data-group-id], .word-space[data-group-id]');
  if (!target || Number(target.dataset.groupId) !== hoveredGroupId) return;
  const nextTarget = event.relatedTarget?.closest?.('.word[data-group-id], .word-space[data-group-id]');
  if (nextTarget && Number(nextTarget.dataset.groupId) === hoveredGroupId) return;
  stopHoveredGroup();
});

function selectedRange() {
  const selection = window.getSelection();
  if (selection && !selection.isCollapsed && selection.rangeCount) return selection.getRangeAt(0);
}

async function saveHighlight(range) {
  if (!editingGroups || scriptMode || editingHighlight || activeRecorder || openingMicrophone) return;
  if (!range) return;
  if (!highlightsReady) {
    status.textContent = 'Please wait for saved highlights to finish loading.';
    return;
  }
  const selection = window.getSelection();
  const selectedWords = [...passage.querySelectorAll('.verse-line .word')].filter(word => {
    try {
      return range.intersectsNode(word);
    } catch (error) {
      return false;
    }
  });
  if (!selectedWords.length) return;

  const line = selectedWords[0].closest('.verse-line');
  if (!selectedWords.every(word => word.closest('.verse-line') === line)) {
    selection.removeAllRanges();
    status.textContent = 'Highlight one verse at a time.';
    return;
  }

  const verse = Number(line.dataset.verse);
  const reference = line.closest('.verse-row').dataset.reference;
  const indices = selectedWords.map(word => Number(word.dataset.word));
  const start = Math.min(...indices);
  const end = Math.max(...indices);
  const overlapping = highlights.filter(item => item.verse === verse && item.start <= end && item.end >= start);

  if (overlapping.some(item => item.start !== start || item.end !== end)) {
    selection.removeAllRanges();
    status.textContent = 'Select the full highlighted group to clear it.';
    return;
  }
  editingHighlight = true;
  selection.removeAllRanges();
  try {
    const headers = await groupEditorHeaders();
    if (overlapping.length) {
      const ids = overlapping.map(item => item.id).filter(Boolean).join(',');
      const response = await fetch(`${SUPABASE_URL}/rest/v1/${HIGHLIGHT_TABLE}?id=in.(${ids})`, {
        method: 'DELETE',
        headers
      });
      if (!response.ok) throw new Error('Delete failed');
      highlights = highlights.filter(item => !overlapping.includes(item));
      const paths = overlapping.map(item => recordings.get(item.id)?.object_path).filter(Boolean);
      overlapping.forEach(item => recordings.delete(item.id));
      updateDisplay();
      await removeGroupAudio(paths);
      status.textContent = `Cleared highlighting in verse ${reference}.`;
      return;
    }

    const nextColor = highlights.length ? (highlights.at(-1).color % 2) + 1 : 1;
    const response = await fetch(`${SUPABASE_URL}/rest/v1/${HIGHLIGHT_TABLE}`, {
      method: 'POST',
      headers: { ...headers, Prefer: 'return=representation' },
      body: JSON.stringify({ passage_key: PASSAGE_KEY, verse, start_word: start, end_word: end, color: nextColor })
    });
    if (!response.ok) throw new Error('Save failed');
    const [saved] = await response.json();
    highlights.push({ id: saved.id, verse, start, end, color: nextColor });
    updateDisplay();
    status.textContent = `Highlighted and saved a word group in verse ${reference}.`;
  } catch (error) {
    status.textContent = 'The highlight could not be changed. Please try again.';
  } finally {
    editingHighlight = false;
  }
}

passage.addEventListener('mouseup', event => {
  if (event.target.closest('.verse-line') && !event.target.closest('button')) {
    saveHighlight(selectedRange());
  }
});

let pendingHighlightRange;
highlightSelection?.addEventListener('pointerdown', () => {
  pendingHighlightRange = selectedRange()?.cloneRange();
});
highlightSelection?.addEventListener('mousedown', event => event.preventDefault());
highlightSelection?.addEventListener('click', () => {
  const range = pendingHighlightRange || selectedRange();
  pendingHighlightRange = null;
  if (!range) {
    status.textContent = 'Select words within one verse first.';
    return;
  }
  saveHighlight(range);
});

async function groupEditorHeaders() {
  const { data: { session } } = await editorClient.auth.getSession();
  if (session?.user.id !== EDITOR_ID) throw new Error('Teacher sign-in required');
  return supabaseHeaders({ Authorization: `Bearer ${session.access_token}` });
}

async function startGroupEditing() {
  editorForm.hidden = true;
  stopHoveredGroup();
  stopRecordedVerse();
  if (!await loadRemoteHighlights(await groupEditorHeaders())) return;
  editingGroups = true;
  updateDisplay();
}

editGroups.addEventListener('click', async () => {
  if (activeRecorder || openingMicrophone || editingHighlight) return;
  if (editingGroups) {
    editingGroups = false;
    updateDisplay();
    return;
  }
  if (!editorForm.hidden) {
    editorForm.hidden = true;
    editorPasscode.value = '';
    return;
  }

  editGroups.disabled = true;
  try {
    if (!editorClient) {
      const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.57.4/+esm');
      editorClient = createClient(SUPABASE_URL, SUPABASE_KEY);
    }
    const { data: { session } } = await editorClient.auth.getSession();
    if (session?.user.id === EDITOR_ID) {
      await startGroupEditing();
    } else {
      editorForm.hidden = false;
      editorPasscode.focus();
    }
  } catch (error) {
    status.textContent = 'Teacher sign-in is unavailable. Please try again.';
  } finally {
    editGroups.disabled = scriptMode;
  }
});

editorForm.addEventListener('submit', async event => {
  event.preventDefault();
  const submit = editorForm.querySelector('button');
  if (submit.disabled) return;
  submit.disabled = true;
  try {
    const { error } = await editorClient.auth.signInWithPassword({ email: EDITOR_EMAIL, password: editorPasscode.value });
    if (error) throw error;
    editorPasscode.value = '';
    await startGroupEditing();
  } catch (error) {
    status.textContent = 'Teacher sign-in failed. Check the passcode and try again.';
  } finally {
    submit.disabled = false;
  }
});

scriptToggle?.addEventListener('click', () => {
  if (activeRecorder || openingMicrophone || editingHighlight) return;
  editorForm.hidden = true;
  scriptMode = !scriptMode;
  if (scriptMode) setAudioEnabled(false);
  updateDisplay();
});

function setAudioEnabled(enabled) {
  audioEnabled = enabled;
  audioToggle.checked = enabled;
  if (!enabled) {
    stopHoveredGroup();
    stopRecordedVerse();
    resetActiveVerse();
  }
}

audioToggle.addEventListener('change', () => {
  setAudioEnabled(scriptMode ? false : audioToggle.checked);
});

updateDisplay();
loadPointedText();
loadRemoteHighlights();
