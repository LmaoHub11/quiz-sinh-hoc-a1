// ============================================================================
// QUIZ SINH HỌC A1 - NOTEBOOKLM STYLE + LIVE CO-OP 5 NGƯỜI
// ============================================================================

(function () {
  'use strict';

  // --- Sound Effects using Web Audio API (No external assets needed) ---
  // --- Sound Effects using Web Audio API (No external assets needed) ---
  const Sound = {
    ctx: null,
    muted: localStorage.getItem('sh_sound_muted') === 'true',
    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
    },
    toggleMute() {
      this.muted = !this.muted;
      localStorage.setItem('sh_sound_muted', this.muted);
      this.updateIcons();
      showToast(this.muted ? '🔇 Đã tắt âm thanh' : '🔊 Đã bật âm thanh');
    },
    updateIcons() {
      const iconName = this.muted ? 'volume_off' : 'volume_up';
      const topIcon = document.getElementById('soundIcon');
      const quizIcon = document.getElementById('quizSoundIcon');
      const sideIcon = document.getElementById('sidebarSoundIcon');
      const sideText = document.getElementById('sidebarSoundText');
      if (topIcon) topIcon.textContent = iconName;
      if (quizIcon) quizIcon.textContent = iconName;
      if (sideIcon) sideIcon.textContent = iconName;
      if (sideText) sideText.textContent = this.muted ? 'Âm thanh: Đã tắt' : 'Âm thanh: Đang bật';
    },
    playTone(freq, type, duration, delay = 0, gainLevel = 0.12) {
      if (this.muted) return;
      try {
        this.init();
        if (!this.ctx) return;
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
        gain.gain.setValueAtTime(gainLevel, this.ctx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + delay + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(this.ctx.currentTime + delay);
        osc.stop(this.ctx.currentTime + delay + duration);
      } catch (e) {
        // audio fail silent
      }
    },
    correct() {
      this.playTone(523.25, 'sine', 0.18, 0, 0.15); // C5
      this.playTone(659.25, 'sine', 0.28, 0.1, 0.15); // E5
      this.playTone(783.99, 'sine', 0.35, 0.2, 0.12); // G5
    },
    wrong() {
      this.playTone(220, 'triangle', 0.18, 0, 0.15);
      this.playTone(180, 'sine', 0.22, 0.08, 0.15);
    },
    shuffle() {
      this.playTone(440, 'sine', 0.08, 0, 0.08);
      this.playTone(550, 'sine', 0.08, 0.05, 0.08);
      this.playTone(660, 'sine', 0.08, 0.1, 0.08);
    },
    tick() {
      this.playTone(880, 'sine', 0.05, 0, 0.06);
    },
    tickUrgent() {
      this.playTone(1100, 'triangle', 0.09, 0, 0.14);
      this.playTone(880, 'sine', 0.06, 0.04, 0.1);
    },
    streak() {
      this.playTone(523.25, 'sine', 0.1, 0, 0.15);
      this.playTone(659.25, 'sine', 0.1, 0.08, 0.15);
      this.playTone(783.99, 'sine', 0.12, 0.16, 0.15);
      this.playTone(1046.5, 'sine', 0.25, 0.24, 0.18);
    }
  };

  // --- Utility Functions ---
  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  // --- Confetti Animation ---
  function launchConfetti() {
    const colors = ['#4285f4', '#34a853', '#fbbc05', '#ea4335', '#a8c7fa', '#9b72cb'];
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const count = 90;
    const pieces = Array.from({ length: count }, () => ({
      x: canvas.width / 2,
      y: canvas.height * 0.4,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.8) * 16,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      tilt: Math.random() * 10,
      tiltSpeed: Math.random() * 0.1 + 0.05
    }));

    let frame = 0;
    function anim() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35;
        p.tilt += p.tiltSpeed;
        ctx.save();
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.size, p.size * Math.sin(p.tilt), 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      frame++;
      if (frame < 120) {
        requestAnimationFrame(anim);
      } else {
        canvas.remove();
      }
    }
    anim();
  }

  // --- App State ---
  const State = {
    currentView: 'welcome', // 'welcome' | 'subjects' | 'liveLobby' | 'quiz' | 'result'
    currentSubjectId: null, // Ban đầu khi mở trang web thì user chưa chọn môn nào
    activeChapterId: null,
    chapterTitle: '',
    questions: [], // Question instances with state
    currentIndex: 0,
    reviewFilter: 'wrong', // 'wrong' | 'all'
    userAnswers: {}, // index -> { selectedIndex, isCorrect, eliminated: [], selectedBy: '' }
    limitCount: 0, // 0 = all
    shuffleQ: true,
    shuffleA: false,
    theme: localStorage.getItem('sh_theme') || 'dark',

    // Live Co-op & Versus State (Phòng 10 người)
    liveMode: false,
    liveModeType: 'coop', // 'coop' | 'versus'
    liveTimerSeconds: 0, // 0 = Không giới hạn, hoặc 30, 45, 60, 90 giây
    roomId: null,
    userName: localStorage.getItem('sh_username') || '',
    currentUser: null,
    members: [],
    roundLeaderboard: [],

    // Best scores map: key -> { score, total, pct }
    highScores: JSON.parse(localStorage.getItem('sh_highscores') || '{}'),

    // Dual Mode & Mock Exam State (Áp dụng đồng bộ cho mọi môn học)
    examMode: false,
    examRevealMode: 'end', // 'end' (sau khi làm xong) | 'instant' (sau mỗi câu)
    activeMockExamId: null,
    pendingMockExamId: null,
    studyBankFilter: 'all', // 'all' | chapterId
    studyBankSearch: '',
    studyBankPage: 1,
    studyBankPageSize: 15,
    studyBankAnswers: {} // `${courseId}_${q.n}` -> { selectedIdx, isCorrect }
  };

  const STORAGE_KEY = 'sh_current_quiz_state_v1';
  const STUDY_PROGRESS_KEY = 'sh_study_progress_v1';
  const EXAM_HISTORY_KEY = 'sh_exam_history_v1';

  // --- Question Model Adapter ---
  function prepareQuestion(rawQ, chapterTitle, shuffleOptions) {
    let options = rawQ.o.map((text, idx) => ({
      text,
      isCorrect: idx === rawQ.a,
      origIdx: idx
    }));

    if (shuffleOptions) {
      options = shuffleArray(options);
    }

    return {
      origNumber: rawQ.n,
      chapter: chapterTitle,
      text: rawQ.q,
      options: options,
      correctOptionIdx: options.findIndex(o => o.isCorrect),
      exp: rawQ.exp || ''
    };
  }

  // --- Question Countdown Timer (Đếm ngược hoặc Không giới hạn thời gian) ---
  const QuestionTimer = {
    totalSeconds: 0,
    timeLeft: 0,
    interval: null,
    active: false,

    start(seconds = 0) {
      this.stop();
      const s = parseInt(seconds, 10);
      if (isNaN(s) || s <= 0) {
        // Chế độ Không Giới Hạn: Ẩn thanh đếm ngược, nhóm thảo luận làm bài thoải mái
        this.totalSeconds = 0;
        this.timeLeft = 0;
        this.active = false;
        this.hide();
        return;
      }

      this.totalSeconds = s;
      this.timeLeft = this.totalSeconds;
      this.active = true;

      const wrap = document.getElementById('questionTimerWrap');
      if (wrap) {
        wrap.classList.remove('hidden', 'urgent');
      }
      this.updateUI();

      this.interval = setInterval(() => {
        this.timeLeft--;
        this.updateUI();

        if (this.timeLeft <= 5 && this.timeLeft > 0) {
          Sound.tickUrgent();
        }

        if (this.timeLeft <= 0) {
          this.stop();
          this.onExpire();
        }
      }, 1000);
    },

    stop() {
      if (this.interval) {
        clearInterval(this.interval);
        this.interval = null;
      }
      this.active = false;
    },

    hide() {
      this.stop();
      const wrap = document.getElementById('questionTimerWrap');
      if (wrap) wrap.classList.add('hidden');
    },

    updateUI() {
      const countdownEl = document.getElementById('timerCountdown');
      const barEl = document.getElementById('questionTimerBar');
      const wrap = document.getElementById('questionTimerWrap');

      if (countdownEl) countdownEl.textContent = `${Math.max(0, this.timeLeft)}s`;
      if (barEl) {
        const pct = Math.max(0, (this.timeLeft / this.totalSeconds) * 100);
        barEl.style.width = pct + '%';
      }
      if (wrap) {
        if (this.timeLeft <= 5 && this.timeLeft > 0) {
          wrap.classList.add('urgent');
        } else {
          wrap.classList.remove('urgent');
        }
      }
    },

    onExpire() {
      if (State.liveMode && State.liveModeType === 'versus') {
        if (!State.userAnswers[State.currentIndex]) {
          App.handleOptionClick(-1);
        }
      }
    }
  };

  // --- WebRTC Voice Chat Manager (P2P Mesh - Perfect Negotiation & Mobile Audio Fix) ---
  const VoiceChat = {
    localStream: null,
    audioCtx: null,
    peers: new Map(), // userId -> peerData { pc, targetUserId, makingOffer, ignoreOffer, isPolite, candidatesQueue, hasRemoteDescription }
    audioElements: new Map(), // userId -> HTMLAudioElement
    joined: false,
    muted: false,

    init() {
      // Mở khóa hệ thống AudioContext & HTMLAudioElement trên Mobile khi người dùng chạm bất kỳ đâu
      const unlockAudio = () => {
        try {
          if (!this.audioCtx) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (AudioContextClass) {
              this.audioCtx = new AudioContextClass();
            }
          }
          if (this.audioCtx && this.audioCtx.state === 'suspended') {
            this.audioCtx.resume();
          }
        } catch (e) {}

        this.resumeAllAudio();
      };

      window.addEventListener('click', unlockAudio, { passive: true });
      window.addEventListener('touchstart', unlockAudio, { passive: true });
      window.addEventListener('touchend', unlockAudio, { passive: true });
    },

    resumeAllAudio() {
      this.audioElements.forEach((audio) => {
        if (audio && audio.srcObject) {
          audio.volume = 1.0;
          audio.muted = false;
          if (audio.paused) {
            audio.play().catch(() => {});
          }
        }
      });
      this.hideAudioUnlockBanner();
    },

    showAudioUnlockBanner() {
      let banner = document.getElementById('audioUnlockBanner');
      if (!banner) {
        banner = document.createElement('div');
        banner.id = 'audioUnlockBanner';
        banner.className = 'audio-unlock-toast';
        banner.innerHTML = `
          <span class="material-symbols-rounded">volume_up</span>
          <span>Chạm vào đây để bật loa nghe bạn bè nói</span>
        `;
        banner.addEventListener('click', () => this.resumeAllAudio());
        document.body.appendChild(banner);
      }
      banner.classList.remove('hidden');
    },

    hideAudioUnlockBanner() {
      const banner = document.getElementById('audioUnlockBanner');
      if (banner) banner.classList.add('hidden');
    },

    async toggleMic() {
      if (!this.joined) {
        await this.joinVoice();
      } else {
        this.setMute(!this.muted);
      }
    },

    async joinVoice() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast('Trình duyệt không hỗ trợ truy cập Microphone WebRTC!');
        return;
      }

      this.resumeAllAudio();

      try {
        let stream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            audio: {
              echoCancellation: true,
              noiseSuppression: true,
              autoGainControl: true
            },
            video: false
          });
        } catch (err) {
          console.warn('[WebRTC] Thử lại getUserMedia với audio: true cơ bản...', err);
          stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
        }

        this.localStream = stream;
        this.joined = true;
        this.muted = false;

        this.updateBtnUI();
        showToast('🎙️ Đã kết nối Micro! Bạn có thể nói chuyện trực tiếp với bạn bè.');

        LiveRoom.send({
          type: 'voice_mute_state',
          voiceActive: true,
          voiceMuted: false
        });

        // 1. Gắn audio track vào tất cả các peer connection đã tạo
        this.peers.forEach((peerData) => {
          this.attachLocalTracksToPc(peerData.pc);
        });

        // 2. Khởi tạo kết nối tới các thành viên online khác chưa có peer
        State.members.forEach(m => {
          if (m.id !== State.currentUser?.id && m.status === 'online') {
            this.getOrCreatePeer(m.id);
          }
        });
      } catch (err) {
        console.error('[Voice Error]', err);
        showToast('Không thể bật Mic: Vui lòng cho phép quyền Microphone trong trình duyệt!');
      }
    },

    attachLocalTracksToPc(pc) {
      if (!this.localStream) return;
      const audioTrack = this.localStream.getAudioTracks()[0];
      if (!audioTrack) return;

      const transceivers = pc.getTransceivers ? pc.getTransceivers() : [];
      const audioTransceiver = transceivers.find(t => t.receiver && t.receiver.track && t.receiver.track.kind === 'audio')
        || transceivers.find(t => t.sender && t.sender.track && t.sender.track.kind === 'audio');

      if (audioTransceiver) {
        audioTransceiver.direction = 'sendrecv';
        if (audioTransceiver.sender) {
          audioTransceiver.sender.replaceTrack(audioTrack);
        }
      } else {
        const senders = pc.getSenders ? pc.getSenders() : [];
        const existingSender = senders.find(s => s.track && s.track.kind === 'audio');
        if (existingSender) {
          existingSender.replaceTrack(audioTrack);
        } else {
          pc.addTrack(audioTrack, this.localStream);
        }
      }
    },

    setMute(muted) {
      if (!this.joined || !this.localStream) return;
      this.muted = muted;
      this.localStream.getAudioTracks().forEach(track => {
        track.enabled = !muted;
      });
      this.updateBtnUI();
      showToast(muted ? '🔇 Đã tắt Micro' : '🎙️ Đã bật Micro');

      LiveRoom.send({
        type: 'voice_mute_state',
        voiceActive: true,
        voiceMuted: muted
      });
    },

    leaveVoice() {
      if (this.localStream) {
        this.localStream.getTracks().forEach(t => t.stop());
        this.localStream = null;
      }
      this.peers.forEach(peerData => {
        try { peerData.pc.close(); } catch (e) {}
      });
      this.peers.clear();
      this.audioElements.forEach(el => {
        try {
          el.pause();
          el.srcObject = null;
          el.remove();
        } catch (e) {}
      });
      this.audioElements.clear();
      this.joined = false;
      this.muted = false;
      this.updateBtnUI();
      this.hideAudioUnlockBanner();

      LiveRoom.send({
        type: 'voice_mute_state',
        voiceActive: false,
        voiceMuted: false
      });
    },

    removePeer(targetUserId) {
      const peerData = this.peers.get(targetUserId);
      if (peerData) {
        try { peerData.pc.close(); } catch (e) {}
        this.peers.delete(targetUserId);
      }
      const audio = this.audioElements.get(targetUserId);
      if (audio) {
        try {
          audio.pause();
          audio.srcObject = null;
          audio.remove();
        } catch (e) {}
        this.audioElements.delete(targetUserId);
      }
    },

    updateBtnUI() {
      const btn = document.getElementById('voiceMicBtn');
      const icon = document.getElementById('voiceMicIcon');
      const label = document.getElementById('voiceMicLabel');
      if (!btn) return;

      if (!this.joined) {
        btn.className = 'btn outline sm voice-btn';
        if (icon) icon.textContent = 'mic_off';
        if (label) label.textContent = 'Bật Mic';
      } else if (this.muted) {
        btn.className = 'btn outline sm voice-btn muted';
        if (icon) icon.textContent = 'mic_off';
        if (label) label.textContent = 'Đang tắt mic';
      } else {
        btn.className = 'btn outline sm voice-btn active';
        if (icon) icon.textContent = 'mic';
        if (label) label.textContent = 'Đang nói';
      }
    },

    getOrCreatePeer(targetUserId) {
      if (this.peers.has(targetUserId)) {
        return this.peers.get(targetUserId);
      }

      console.log(`[WebRTC] Tạo kết nối đàm thoại P2P với ${targetUserId}`);

      const pc = new RTCPeerConnection({
        iceServers: [
          { urls: 'stun:stun.l.google.com:19302' },
          { urls: 'stun:stun1.l.google.com:19302' },
          { urls: 'stun:stun2.l.google.com:19302' },
          { urls: 'stun:stun3.l.google.com:19302' },
          { urls: 'stun:stun.cloudflare.com:3478' }
        ]
      });

      const myId = State.currentUser?.id || '';
      // Deterministic polite peer (giải quyết 100% hiện tượng xung đột offer glare)
      const isPolite = myId > targetUserId;

      const peerData = {
        pc,
        targetUserId,
        makingOffer: false,
        ignoreOffer: false,
        isPolite,
        candidatesQueue: [],
        hasRemoteDescription: false
      };

      this.peers.set(targetUserId, peerData);

      // Cấu hình transceiver audio: nếu có mic thì gửi, chưa bật mic thì sẵn sàng nhận (recvonly)
      try {
        if (this.localStream) {
          this.attachLocalTracksToPc(pc);
        } else if (pc.addTransceiver) {
          pc.addTransceiver('audio', { direction: 'recvonly' });
        }
      } catch (e) {
        console.warn('[WebRTC Transceiver init]', e);
      }

      // 1. Tự động đàm phán lại khi có track mới (Perfect Negotiation)
      pc.onnegotiationneeded = async () => {
        try {
          peerData.makingOffer = true;
          const offer = await pc.createOffer();
          if (pc.signalingState !== 'stable') return;
          await pc.setLocalDescription(offer);
          LiveRoom.send({
            type: 'voice_signal',
            targetUserId: targetUserId,
            signal: { sdp: pc.localDescription }
          });
        } catch (err) {
          console.error(`[WebRTC Negotiation Error ${targetUserId}]`, err);
        } finally {
          peerData.makingOffer = false;
        }
      };

      // 2. Trao đổi ICE candidate
      pc.onicecandidate = (event) => {
        if (event.candidate) {
          LiveRoom.send({
            type: 'voice_signal',
            targetUserId: targetUserId,
            signal: { candidate: event.candidate }
          });
        }
      };

      // 3. Nhận audio track từ bạn học (Khắc phục triệt để lỗi Mobile không phát tiếng)
      pc.ontrack = (event) => {
        console.log(`[WebRTC] Đã nhận luồng âm thanh từ ${targetUserId}`);
        let audio = this.audioElements.get(targetUserId);
        if (!audio) {
          audio = document.createElement('audio');
          audio.id = `remote_audio_${targetUserId}`;
          audio.autoplay = true;
          audio.playsInline = true;
          audio.setAttribute('playsinline', '');
          audio.setAttribute('webkit-playsinline', '');
          audio.muted = false;
          audio.volume = 1.0;

          let container = document.getElementById('webrtcAudioContainer');
          if (!container) {
            container = document.createElement('div');
            container.id = 'webrtcAudioContainer';
            container.style.position = 'fixed';
            container.style.bottom = '0';
            container.style.left = '0';
            container.style.width = '0';
            container.style.height = '0';
            container.style.overflow = 'hidden';
            container.style.pointerEvents = 'none';
            container.style.zIndex = '-1';
            document.body.appendChild(container);
          }
          container.appendChild(audio);
          this.audioElements.set(targetUserId, audio);
        }

        const stream = (event.streams && event.streams[0]) ? event.streams[0] : new MediaStream([event.track]);
        audio.srcObject = stream;
        audio.volume = 1.0;
        audio.muted = false;

        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.then(() => {
            console.log(`[WebRTC] Loa đang phát giọng nói từ ${targetUserId}`);
            this.hideAudioUnlockBanner();
          }).catch((err) => {
            console.warn(`[WebRTC Autoplay Policy] Trình duyệt điện thoại cần chạm màn hình để phát âm thanh:`, err);
            this.showAudioUnlockBanner();
          });
        }
      };

      pc.oniceconnectionstatechange = () => {
        console.log(`[WebRTC ICE ${targetUserId}] Trạng thái kết nối: ${pc.iceConnectionState}`);
        if (pc.iceConnectionState === 'failed') {
          if (peerData.isPolite && pc.restartIce) {
            try { pc.restartIce(); } catch (e) {}
          }
        }
      };

      return peerData;
    },

    async handleSignal(senderUserId, signal) {
      const peerData = this.getOrCreatePeer(senderUserId);
      const { pc } = peerData;

      try {
        if (signal.sdp) {
          const description = new RTCSessionDescription(signal.sdp);
          const readyForOffer = !peerData.makingOffer && (pc.signalingState === 'stable' || pc.signalingState === 'have-remote-offer');
          const offerCollision = description.type === 'offer' && !readyForOffer;

          peerData.ignoreOffer = !peerData.isPolite && offerCollision;
          if (peerData.ignoreOffer) {
            console.warn(`[WebRTC] Glare: Bên impolite bỏ qua offer từ ${senderUserId}`);
            return;
          }

          if (offerCollision && peerData.isPolite) {
            console.warn(`[WebRTC] Glare: Bên polite rollback để chấp nhận offer từ ${senderUserId}`);
            await pc.setLocalDescription({ type: 'rollback' });
          }

          await pc.setRemoteDescription(description);
          peerData.hasRemoteDescription = true;

          // Giải phóng các ICE candidate đã nhận trước khi có Remote Description
          while (peerData.candidatesQueue.length > 0) {
            const c = peerData.candidatesQueue.shift();
            try {
              await pc.addIceCandidate(c);
            } catch (e) {
              console.warn('[WebRTC Candidate Error]', e);
            }
          }

          if (description.type === 'offer') {
            if (this.localStream) {
              this.attachLocalTracksToPc(pc);
            }
            const answer = await pc.createAnswer();
            await pc.setLocalDescription(answer);
            LiveRoom.send({
              type: 'voice_signal',
              targetUserId: senderUserId,
              signal: { sdp: pc.localDescription }
            });
          }
        } else if (signal.candidate) {
          const candidate = new RTCIceCandidate(signal.candidate);
          if (peerData.hasRemoteDescription && pc.remoteDescription) {
            await pc.addIceCandidate(candidate);
          } else {
            peerData.candidatesQueue.push(candidate);
          }
        }
      } catch (err) {
        console.error(`[WebRTC Signal Error ${senderUserId}]`, err);
      }
    }
  };

  // --- Khung Chat Nổi & Xem Trước Tin Nhắn (Floating Chat) ---
  const FloatingChat = {
    unreadCount: 0,
    previewTimer: null,
    isOpen: false,
    isMinimized: false,

    init() {
      const floatBtn = document.getElementById('floatingChatBtn');
      const openBtn = document.getElementById('openChatBtn');
      if (floatBtn) floatBtn.addEventListener('click', () => this.toggleWindow());
      if (openBtn) openBtn.addEventListener('click', () => this.toggleWindow());

      const closeBtn = document.getElementById('closeFloatingChatBtn');
      const minBtn = document.getElementById('minimizeChatBtn');
      if (closeBtn) closeBtn.addEventListener('click', () => this.closeWindow());
      if (minBtn) minBtn.addEventListener('click', () => this.toggleMinimize());

      const closePrevBtn = document.getElementById('closeChatPreviewBtn');
      const prevToast = document.getElementById('chatFloatingPreview');
      if (closePrevBtn) {
        closePrevBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.hidePreview();
        });
      }
      if (prevToast) {
        prevToast.addEventListener('click', () => {
          this.hidePreview();
          this.openWindow();
        });
      }

      const form = document.getElementById('chatForm');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const inp = document.getElementById('chatInput');
          if (inp && inp.value.trim()) {
            LiveRoom.sendChatMessage(inp.value.trim());
            inp.value = '';
          }
        });
      }

      document.querySelectorAll('.chat-reactions .reaction-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const emoji = btn.dataset.e || '👍';
          LiveRoom.sendReaction(emoji);
        });
      });
    },

    openWindow() {
      const win = document.getElementById('floatingChatWindow');
      if (!win) return;
      this.isOpen = true;
      this.isMinimized = false;
      win.classList.remove('hidden', 'minimized');
      this.unreadCount = 0;
      this.updateBadges();
      const inp = document.getElementById('chatInput');
      if (inp) setTimeout(() => inp.focus(), 150);
    },

    closeWindow() {
      const win = document.getElementById('floatingChatWindow');
      if (!win) return;
      this.isOpen = false;
      win.classList.add('hidden');
    },

    toggleWindow() {
      if (this.isOpen && !this.isMinimized) {
        this.closeWindow();
      } else {
        this.openWindow();
      }
    },

    toggleMinimize() {
      const win = document.getElementById('floatingChatWindow');
      if (!win) return;
      this.isMinimized = !this.isMinimized;
      win.classList.toggle('minimized', this.isMinimized);
    },

    showPreview(message) {
      const preview = document.getElementById('chatFloatingPreview');
      if (!preview) return;

      const avt = document.getElementById('chatPreviewAvatar');
      const sender = document.getElementById('chatPreviewSender');
      const text = document.getElementById('chatPreviewText');

      if (avt) avt.textContent = (message.userName || '?').charAt(0).toUpperCase();
      if (sender) sender.textContent = message.userName || 'Bạn học';
      if (text) text.textContent = message.text || '';

      preview.classList.remove('hidden');
      clearTimeout(this.previewTimer);
      this.previewTimer = setTimeout(() => {
        this.hidePreview();
      }, 4500);
    },

    hidePreview() {
      const preview = document.getElementById('chatFloatingPreview');
      if (preview) preview.classList.add('hidden');
    },

    updateBadges() {
      const b1 = document.getElementById('unreadChatBadge');
      const b2 = document.getElementById('floatingUnreadBadge');
      [b1, b2].forEach(b => {
        if (!b) return;
        if (this.unreadCount > 0) {
          b.textContent = this.unreadCount;
          b.classList.remove('hidden');
        } else {
          b.classList.add('hidden');
        }
      });
    }
  };

  // --- Bảng Xếp Hạng Trực Tiếp (Live Leaderboard trong Versus Mode) ---
  const Leaderboard = {
    nextTimer: null,
    countdownSeconds: 5,

    show(roundPointsMap = {}) {
      const modal = document.getElementById('liveLeaderboardModal');
      const list = document.getElementById('leaderboardList');
      const roundText = document.getElementById('leaderboardRoundText');
      const timerBadge = document.getElementById('leaderboardTimerBadge');
      if (!modal || !list) return;

      const sorted = [...State.members].sort((a, b) => (b.score || 0) - (a.score || 0));

      if (roundText) {
        roundText.textContent = `Câu ${State.currentIndex + 1}/${State.questions.length} · Kết quả vòng đấu`;
      }

      const colors = ['#4285f4', '#ea4335', '#fbbc05', '#34a853', '#9b72cb', '#ff6d00', '#00b0ff', '#00c853'];
      let html = '';

      sorted.forEach((m, idx) => {
        const rank = idx + 1;
        const isMe = State.currentUser && m.id === State.currentUser.id;
        const color = colors[idx % colors.length];
        const roundPts = roundPointsMap[m.id]?.points || 0;
        const medal = rank === 1 ? '🥇' : (rank === 2 ? '🥈' : (rank === 3 ? '🥉' : rank));

        html += `
          <div class="leaderboard-item ${isMe ? 'me' : ''} ${rank <= 3 ? 'top-' + rank : ''}">
            <div class="rank-badge">${medal}</div>
            <div class="leaderboard-avatar" style="background-color:${color}">
              ${(m.name || '?').charAt(0).toUpperCase()}
            </div>
            <div class="leaderboard-user-info">
              <div class="leaderboard-name">
                <span>${m.name}${isMe ? ' (Bạn)' : ''}</span>
                ${m.isHost ? '<span>👑</span>' : ''}
              </div>
              ${m.streak >= 2 ? `<div class="leaderboard-streak">🔥 Chuỗi ${m.streak} câu đúng</div>` : ''}
            </div>
            <div class="leaderboard-score-info">
              <span class="round-points ${roundPts > 0 ? '' : 'zero'}">${roundPts > 0 ? '+' + roundPts + 'đ' : '0đ'}</span>
              <span class="total-score">${m.score || 0}đ</span>
            </div>
          </div>
        `;
      });

      list.innerHTML = html;
      modal.classList.remove('hidden');

      this.countdownSeconds = 5;
      if (timerBadge) timerBadge.textContent = `Câu tiếp theo trong: ${this.countdownSeconds}s`;

      clearInterval(this.nextTimer);
      this.nextTimer = setInterval(() => {
        this.countdownSeconds--;
        if (timerBadge) timerBadge.textContent = `Câu tiếp theo trong: ${this.countdownSeconds}s`;
        if (this.countdownSeconds <= 0) {
          clearInterval(this.nextTimer);
          modal.classList.add('hidden');
          if (State.currentUser?.isHost) {
            App.nextQuestion();
          }
        }
      }, 1000);

      const closeBtn = document.getElementById('closeLeaderboardModal');
      const closeBtn2 = document.getElementById('leaderboardCloseBtn');
      const nextBtn = document.getElementById('leaderboardNextBtn');

      const hide = () => {
        clearInterval(this.nextTimer);
        modal.classList.add('hidden');
      };
      if (closeBtn) closeBtn.onclick = hide;
      if (closeBtn2) closeBtn2.onclick = hide;
      if (nextBtn) {
        nextBtn.onclick = () => {
          hide();
          if (State.currentUser?.isHost) {
            App.nextQuestion();
          } else {
            showToast('Chỉ Host mới có quyền chuyển câu ngay lập tức.');
          }
        };
      }
    }
  };

  // --- Danh Mục Bên Trái (Left Sidebar) ---
  const Sidebar = {
    init() {
      const toggleBtn = document.getElementById('sidebarToggleBtn');
      const closeBtn = document.getElementById('closeSidebarBtn');
      const scrim = document.getElementById('sidebarScrim');
      const quickLiveBtn = document.getElementById('navLiveQuickBtn');
      const sidebarLiveBtn = document.getElementById('sidebarLiveBtn');
      const addSubjectBtn = document.getElementById('sidebarAddSubjectBtn');
      const soundBtn = document.getElementById('sidebarSoundBtn');
      const themeBtn = document.getElementById('sidebarThemeBtn');
      const helpBtn = document.getElementById('sidebarHelpBtn');

      if (toggleBtn) toggleBtn.addEventListener('click', () => this.toggle(true));
      if (closeBtn) closeBtn.addEventListener('click', () => this.toggle(false));
      if (scrim) scrim.addEventListener('click', () => this.toggle(false));

      // Nút Trang chủ trên Sidebar
      const sidebarHomeBtn = document.getElementById('sidebarHomeBtn');
      if (sidebarHomeBtn) {
        sidebarHomeBtn.addEventListener('click', () => {
          this.toggle(false);
          Router.navigate('/');
        });
      }

      // Nút Phòng Live trên Sidebar & Topbar
      const goToLive = () => {
        this.toggle(false);
        Router.navigate('/live');
      };

      if (quickLiveBtn) quickLiveBtn.addEventListener('click', goToLive);
      if (sidebarLiveBtn) sidebarLiveBtn.addEventListener('click', goToLive);

      if (addSubjectBtn) {
        addSubjectBtn.addEventListener('click', () => {
          this.toggle(false);
          const modal = document.getElementById('addSubjectModal');
          if (modal) modal.classList.remove('hidden');
        });
      }

      if (soundBtn) soundBtn.addEventListener('click', () => Sound.toggleMute());
      if (themeBtn) themeBtn.addEventListener('click', () => App.toggleTheme());
      if (helpBtn) {
        helpBtn.addEventListener('click', () => {
          this.toggle(false);
          const modal = document.getElementById('addSubjectModal');
          if (modal) modal.classList.remove('hidden');
        });
      }
    },

    toggle(open) {
      const sidebar = document.getElementById('appSidebar');
      const scrim = document.getElementById('sidebarScrim');
      if (!sidebar) return;
      if (open === undefined) open = !sidebar.classList.contains('open');
      sidebar.classList.toggle('open', open);
      if (scrim) scrim.classList.toggle('show', open);
    },

    renderSubjectList() {
      const list = document.getElementById('sidebarSubjectList');
      if (!list) return;
      const courses = window.COURSES_DATA || window.SUBJECTS_DATA || [];
      let html = '';
      courses.forEach(c => {
        const isActive = c.id === State.currentSubjectId;
        const totalQ = c.chapters.reduce((sum, ch) => sum + ch.questions.length, 0);
        html += `
          <button class="sidebar-menu-item ${isActive ? 'active' : ''}" data-subject-id="${c.id}">
            <span class="material-symbols-rounded" style="color:${c.color || 'var(--primary)'}">${c.icon || 'school'}</span>
            <span>${c.title}</span>
            <span class="item-badge">${totalQ}c</span>
          </button>
        `;
      });
      list.innerHTML = html;

      list.querySelectorAll('.sidebar-menu-item').forEach(btn => {
        btn.addEventListener('click', () => {
          const sId = btn.dataset.subjectId;
          if (sId) {
            this.toggle(false);
            Router.navigate(`/course/${sId}`);
          }
        });
      });
    }
  };

  // --- Sảnh Phòng Live Độc Lập (Live Lobby Controller) ---
  const LiveLobby = {
    activeRooms: [],
    pendingJoinRoomId: null,

    init() {
      // 1. Nút mở modal tạo phòng
      const openModalBtn = document.getElementById('lobbyOpenCreateModalBtn');
      const emptyCreateBtn = document.getElementById('emptyCreateRoomBtn');
      const quickLaunchBtn = document.getElementById('quickLaunchLiveForSubjectBtn');

      if (openModalBtn) openModalBtn.addEventListener('click', () => this.openCreateModal());
      if (emptyCreateBtn) emptyCreateBtn.addEventListener('click', () => this.openCreateModal());
      if (quickLaunchBtn) quickLaunchBtn.addEventListener('click', () => {
        this.openCreateModal(State.currentSubjectId);
      });

      // 2. Nút làm mới danh sách phòng
      const refreshBtn = document.getElementById('lobbyRefreshBtn');
      if (refreshBtn) refreshBtn.addEventListener('click', () => {
        this.fetchActiveRooms();
        showToast('Đang cập nhật danh sách phòng Live...');
      });

      // 3. Vào nhanh bằng mã phòng
      const quickJoinBtn = document.getElementById('lobbyQuickJoinBtn');
      const quickCodeInput = document.getElementById('lobbyQuickCodeInput');
      if (quickJoinBtn && quickCodeInput) {
        quickJoinBtn.addEventListener('click', () => {
          const code = (quickCodeInput.value || '').trim().toUpperCase();
          if (!code) {
            showToast('Vui lòng nhập mã phòng!');
            return;
          }
          this.joinRoom(code);
        });
      }

      // 4. Modal tạo phòng nhỏ gọn
      const createModal = document.getElementById('createRoomModal');
      const closeModalBtn = document.getElementById('closeCreateRoomModalBtn');
      const cancelModalBtn = document.getElementById('cancelCreateRoomModalBtn');
      const confirmCreateBtn = document.getElementById('confirmCreateRoomModalBtn');
      const modalSubjectSelect = document.getElementById('modalSubjectSelect');
      const modalRoomInput = document.getElementById('modalRoomIdInput');

      const hideCreateModal = () => {
        if (createModal) createModal.classList.add('hidden');
      };
      if (closeModalBtn) closeModalBtn.addEventListener('click', hideCreateModal);
      if (cancelModalBtn) cancelModalBtn.addEventListener('click', hideCreateModal);

      if (modalSubjectSelect) {
        modalSubjectSelect.addEventListener('change', () => {
          const sId = modalSubjectSelect.value;
          const courses = window.COURSES_DATA || window.SUBJECTS_DATA || [];
          const c = courses.find(x => x.id === sId);
          if (c && modalRoomInput) {
            const prefix = (c.code || c.id).replace(/[^a-zA-Z0-9]/g, '').toUpperCase().substring(0, 6);
            modalRoomInput.value = prefix ? `${prefix}` : 'LIVE';
          }
        });
      }

      // Chế độ thi đấu trong modal
      const modalModeSelector = document.getElementById('modalModeSelector');
      if (modalModeSelector) {
        modalModeSelector.addEventListener('click', (e) => {
          const btn = e.target.closest('button[data-mode]');
          if (!btn) return;
          modalModeSelector.querySelectorAll('button').forEach(b => b.classList.remove('on'));
          btn.classList.add('on');
        });
      }

      // Thời gian mỗi câu trong modal
      const modalTimerSelector = document.getElementById('modalTimerSelector');
      if (modalTimerSelector) {
        modalTimerSelector.addEventListener('click', (e) => {
          const btn = e.target.closest('button[data-timer]');
          if (!btn) return;
          modalTimerSelector.querySelectorAll('button').forEach(b => b.classList.remove('on'));
          btn.classList.add('on');
        });
      }

      if (confirmCreateBtn) {
        confirmCreateBtn.addEventListener('click', () => {
          const nameInput = document.getElementById('modalUserNameInput');
          const roomInput = document.getElementById('modalRoomIdInput');
          const subjectSelect = document.getElementById('modalSubjectSelect');
          const activeModeBtn = document.querySelector('#modalModeSelector button.on');
          const activeTimerBtn = document.querySelector('#modalTimerSelector button.on');

          const name = (nameInput?.value || '').trim() || 'Bạn ' + Math.floor(Math.random() * 90 + 10);
          const room = (roomInput?.value || '').trim().toUpperCase() || 'SHDC';
          const subjectId = subjectSelect?.value || 'sinh_hoc_a1';
          const mode = activeModeBtn?.dataset.mode || 'coop';
          const rawTimer = activeTimerBtn?.dataset.timer;
          const parsedTimer = rawTimer !== undefined ? parseInt(rawTimer, 10) : 0;
          const finalTimer = isNaN(parsedTimer) ? 0 : parsedTimer;

          const courses = window.COURSES_DATA || window.SUBJECTS_DATA || [];
          const selectedCourse = courses.find(c => c.id === subjectId);

          State.currentSubjectId = subjectId;
          State.liveModeType = mode;
          State.liveTimerSeconds = finalTimer;

          hideCreateModal();
          LiveRoom.connect(room, name, false, {
            subjectId: subjectId,
            subjectTitle: selectedCourse ? selectedCourse.title : 'Môn học',
            mode: mode,
            timerSeconds: finalTimer
          });
        });
      }

      // 5. Modal nhập tên nhanh khi bấm "Tham Gia"
      const quickJoinModal = document.getElementById('quickJoinModal');
      const closeQjBtn = document.getElementById('closeQuickJoinModalBtn');
      const cancelQjBtn = document.getElementById('cancelQuickJoinModalBtn');
      const confirmQjBtn = document.getElementById('confirmQuickJoinModalBtn');
      const qjInput = document.getElementById('quickJoinUserNameInput');

      const hideQjModal = () => {
        if (quickJoinModal) quickJoinModal.classList.add('hidden');
        this.pendingJoinRoomId = null;
      };
      if (closeQjBtn) closeQjBtn.addEventListener('click', hideQjModal);
      if (cancelQjBtn) cancelQjBtn.addEventListener('click', hideQjModal);

      if (confirmQjBtn) {
        confirmQjBtn.addEventListener('click', () => {
          const name = (qjInput?.value || '').trim() || 'Bạn ' + Math.floor(Math.random() * 90 + 10);
          localStorage.setItem('sh_username', name);
          const rId = this.pendingJoinRoomId;
          hideQjModal();
          if (rId) {
            LiveRoom.connect(rId, name);
          }
        });
      }

      // 6. Delegation cho nút "Tham Gia" trên các thẻ phòng
      const roomsGrid = document.getElementById('activeRoomsGrid');
      if (roomsGrid) {
        roomsGrid.addEventListener('click', (e) => {
          const btn = e.target.closest('.lobby-join-room-btn');
          if (!btn) return;
          const roomId = btn.dataset.roomId;
          const subjectId = btn.dataset.subjectId;
          if (subjectId) {
            State.currentSubjectId = subjectId;
          }
          if (roomId) {
            this.joinRoom(roomId);
          }
        });
      }
    },

    openCreateModal(preselectedSubjectId = null) {
      const modal = document.getElementById('createRoomModal');
      const select = document.getElementById('modalSubjectSelect');
      const nameInput = document.getElementById('modalUserNameInput');
      const roomInput = document.getElementById('modalRoomIdInput');
      if (!modal || !select) return;

      const courses = window.COURSES_DATA || window.SUBJECTS_DATA || [];
      select.innerHTML = '';
      courses.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = `${c.title} (${c.chapters.length} chương)`;
        select.appendChild(opt);
      });

      const chosenSubject = preselectedSubjectId || State.currentSubjectId || (courses[0] ? courses[0].id : '');
      if (chosenSubject) {
        select.value = chosenSubject;
      }

      const savedName = localStorage.getItem('sh_username') || '';
      if (nameInput) nameInput.value = savedName;

      const currentCourse = courses.find(c => c.id === select.value);
      if (roomInput && currentCourse) {
        const prefix = (currentCourse.code || currentCourse.id).replace(/[^a-zA-Z0-9]/g, '').toUpperCase().substring(0, 6);
        roomInput.value = prefix ? `${prefix}` : 'SHDC';
      }

      modal.classList.remove('hidden');
    },

    joinRoom(roomId) {
      const savedName = localStorage.getItem('sh_username');
      if (!savedName) {
        this.pendingJoinRoomId = roomId;
        const modal = document.getElementById('quickJoinModal');
        const title = document.getElementById('quickJoinTitle');
        const input = document.getElementById('quickJoinUserNameInput');
        if (title) title.textContent = `Tham Gia Phòng: ${roomId}`;
        if (modal) modal.classList.remove('hidden');
        if (input) setTimeout(() => input.focus(), 100);
      } else {
        LiveRoom.connect(roomId, savedName);
      }
    },

    fetchActiveRooms() {
      // 1. Qua WebSocket nếu đang kết nối
      if (LiveRoom.ws && LiveRoom.ws.readyState === WebSocket.OPEN) {
        LiveRoom.send({ type: 'get_active_rooms' });
      }

      // 2. Fetch API HTTP
      fetch('/api/active-rooms')
        .then(res => res.json())
        .then(rooms => {
          this.renderActiveRooms(rooms);
        })
        .catch(() => {});
    },

    renderActiveRooms(rooms = []) {
      this.activeRooms = rooms;
      const grid = document.getElementById('activeRoomsGrid');
      const empty = document.getElementById('emptyRoomsState');
      const badge = document.getElementById('activeRoomsCountBadge');

      if (badge) {
        badge.textContent = `${rooms.length} phòng đang mở`;
      }

      if (!grid) return;

      if (!rooms || rooms.length === 0) {
        grid.innerHTML = '';
        if (empty) empty.classList.remove('hidden');
        return;
      }

      if (empty) empty.classList.add('hidden');

      let html = '';
      rooms.forEach(r => {
        const modeLabel = r.mode === 'versus' ? 'Versus ⚔️' : 'Co-op 👥';
        const modeClass = r.mode === 'versus' ? 'versus' : 'coop';
        const timerLabel = (r.timerSeconds && r.timerSeconds > 0) ? `${r.timerSeconds}s/câu` : 'Không giới hạn ♾️';
        const statusText = r.hasStarted
          ? `🟢 Đang thi đấu (Câu ${(r.currentQuestionIndex || 0) + 1}/${r.questionCount || '?'})`
          : `⏳ Đang chờ người vào`;

        html += `
          <div class="active-room-card">
            <div>
              <div class="room-card-head">
                <span class="room-code-badge"><span class="live-dot-mini"></span> PHÒNG: ${r.id}</span>
                <div style="display:flex; gap:6px; align-items:center;">
                  <span class="room-mode-tag ${modeClass}">${modeLabel}</span>
                  <span style="font-size:11px; padding:2px 7px; border-radius:99px; background:var(--surface-2); border:1px solid var(--border); color:var(--text-2);">⏱️ ${timerLabel}</span>
                </div>
              </div>
              <div class="room-subject-title">
                <span class="material-symbols-rounded" style="color:var(--primary); font-size:20px;">school</span>
                <span>${r.subjectTitle || 'Chưa chọn môn'}</span>
              </div>
              <div class="room-host-line">
                <span>Chủ phòng: <b>${r.hostName || 'Host'}</b> 👑</span>
              </div>
            </div>

            <div class="room-stats-row">
              <span class="room-status-indicator">${statusText}</span>
              <span><b>${r.memberCount || 1}/${r.maxMembers || 10}</b> bạn</span>
            </div>

            <button class="btn primary full lobby-join-room-btn" data-room-id="${r.id}" data-subject-id="${r.subjectId || ''}">
              <span class="material-symbols-rounded">sensors</span> Tham gia ngay
            </button>
          </div>
        `;
      });

      grid.innerHTML = html;
    }
  };

  // --- Live Room WebSocket Controller (Phòng 10 người, Co-op & Versus) ---
  const LiveRoom = {
    ws: null,
    connected: false,
    bannerTimer: null,
    manualLeave: false,
    reconnectTimer: null,
    heartbeatTimer: null,
    reconnectAttempts: 0,
    lastPongAt: 0,
    lastOptions: {},

    getUserId() {
      let uid = localStorage.getItem('sh_user_id');
      if (!uid) {
        uid = 'u_' + Math.random().toString(36).substring(2, 9) + Date.now().toString(36).substring(4);
        localStorage.setItem('sh_user_id', uid);
      }
      return uid;
    },

    init() {
      const savedName = localStorage.getItem('sh_username');
      if (savedName) {
        const inp = document.getElementById('userNameInput');
        if (inp) inp.value = savedName;
      }

      // Theo dõi chuyển tab (visibilitychange): Báo trạng thái away / active
      document.addEventListener('visibilitychange', () => {
        const isHidden = document.visibilityState === 'hidden';
        if (State.liveMode && this.connected) {
          this.send({
            type: 'user_activity',
            state: isHidden ? 'away' : 'active'
          });
        }
        if (!isHidden && State.liveMode && !this.manualLeave) {
          this.checkAndReconnect();
        }
      });

      // Tự động kết nối lại khi có mạng trở lại
      window.addEventListener('online', () => {
        if (State.liveMode && !this.manualLeave) {
          this.checkAndReconnect();
        }
      });

      // Đổi chương trực tiếp ngay trên thanh Phòng Live
      const liveChSel = document.getElementById('liveChapterSelect');
      if (liveChSel) {
        liveChSel.addEventListener('change', (e) => {
          if (!State.liveMode) return;
          const chId = e.target.value || 'all';
          App.startQuiz(chId);
        });
      }
    },

    populateLiveChapterSelect() {
      const sel = document.getElementById('liveChapterSelect');
      if (!sel) return;
      const course = App.getCurrentCourse();
      if (!course) {
        sel.classList.add('hidden');
        return;
      }
      sel.classList.remove('hidden');
      const totalQ = course.chapters.reduce((s, c) => s + c.questions.length, 0);
      let html = `<option value="all">Tất cả (${totalQ} câu)</option>`;
      course.chapters.forEach(ch => {
        html += `<option value="${ch.id}">${ch.short || ch.title} (${ch.questions.length} câu)</option>`;
      });
      sel.innerHTML = html;
      if (State.activeChapterId && sel.querySelector(`option[value="${State.activeChapterId}"]`)) {
        sel.value = State.activeChapterId;
      }
    },

    startHeartbeat() {
      this.stopHeartbeat();
      this.lastPongAt = Date.now();
      this.heartbeatTimer = setInterval(() => {
        if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
        // Nếu quá 45s không nhận được bất kỳ phản hồi nào từ server -> chủ động kết nối lại
        if (Date.now() - this.lastPongAt > 45000) {
          console.warn('[LiveRoom] Heartbeat timeout, reconnecting...');
          try { this.ws.close(); } catch (e) {}
          return;
        }
        this.send({ type: 'ping' });
      }, 15000);
    },

    stopHeartbeat() {
      if (this.heartbeatTimer) {
        clearInterval(this.heartbeatTimer);
        this.heartbeatTimer = null;
      }
    },

    checkAndReconnect() {
      if (!this.ws || (this.ws.readyState !== WebSocket.OPEN && this.ws.readyState !== WebSocket.CONNECTING)) {
        console.log('[LiveRoom] Tab active trở lại, tiến hành kết nối lại...');
        this.connect(State.roomId || 'SHDC', State.userName || 'Bạn học', true, this.lastOptions);
      }
    },

    connect(roomId, userName, isReconnecting = false, options = {}) {
      this.manualLeave = false;
      if (options && Object.keys(options).length > 0) {
        this.lastOptions = options;
      }
      if (this.reconnectTimer) {
        clearTimeout(this.reconnectTimer);
        this.reconnectTimer = null;
      }
      this.stopHeartbeat();

      // Gỡ toàn bộ listener của socket cũ trước khi đóng để tránh vòng lặp reconnect vô tận!
      if (this.ws) {
        const oldWs = this.ws;
        this.ws = null;
        oldWs.onopen = null;
        oldWs.onmessage = null;
        oldWs.onclose = null;
        oldWs.onerror = null;
        try { oldWs.close(1000, 'Reconnecting'); } catch (e) {}
      }

      const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${proto}//${location.host}`;

      let ws;
      try {
        ws = new WebSocket(wsUrl);
        this.ws = ws;
      } catch (e) {
        showToast('Không thể kết nối WebSocket Server!');
        return;
      }

      ws.onopen = () => {
        if (ws !== this.ws) return;
        this.connected = true;
        this.reconnectAttempts = 0;
        State.liveMode = true;
        State.roomId = roomId;
        State.userName = userName;
        localStorage.setItem('sh_username', userName);

        const userId = this.getUserId();
        const opts = this.lastOptions || {};

        this.send({
          type: 'join_room',
          roomId: roomId,
          userId: userId,
          userName: userName,
          subjectId: opts.subjectId,
          subjectTitle: opts.subjectTitle,
          mode: opts.mode,
          timerSeconds: opts.timerSeconds
        });

        this.startHeartbeat();
      };

      ws.onmessage = (event) => {
        if (ws !== this.ws) return;
        this.lastPongAt = Date.now();
        try {
          const msg = JSON.parse(event.data);
          if (msg.type === 'pong') return;
          this.handleMessage(msg);
        } catch (e) {
          console.error(e);
        }
      };

      ws.onclose = (ev) => {
        if (ws !== this.ws) return;
        this.connected = false;
        this.stopHeartbeat();
        // Nếu bị Admin ban (4003) hoặc Host kick (4004) thì không tự kết nối lại
        if (ev && (ev.code === 4003 || ev.code === 4004)) return;
        if (State.liveMode && !this.manualLeave) {
          const delay = Math.min(8000, 1500 * Math.pow(1.5, this.reconnectAttempts));
          this.reconnectAttempts++;
          console.log(`[LiveRoom] WebSocket closed (code=${ev?.code}). Kết nối lại sau ${Math.round(delay)}ms...`);
          this.reconnectTimer = setTimeout(() => {
            if (State.liveMode && !this.manualLeave) {
              this.connect(State.roomId, State.userName, true, this.lastOptions);
            }
          }, delay);
        }
      };

      ws.onerror = (err) => {
        if (ws !== this.ws) return;
        console.error('WS Error:', err);
      };
    },

    send(data) {
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        this.ws.send(JSON.stringify(data));
      }
    },

    handleMessage(msg) {
      switch (msg.type) {
        case 'active_rooms_update': {
          LiveLobby.renderActiveRooms(msg.rooms || []);
          break;
        }

        case 'room_joined': {
          State.roomId = msg.roomId;
          State.currentUser = msg.user;
          State.members = msg.members || [];

          if (msg.quizState) {
            State.liveModeType = msg.quizState.mode || 'coop';
            State.liveTimerSeconds = msg.quizState.timerSeconds !== undefined ? msg.quizState.timerSeconds : 0;
            if (msg.quizState.subjectId) {
              State.currentSubjectId = msg.quizState.subjectId;
            }
          }

          // Đổ danh sách chương vào thanh Live Bar để Host/thành viên đổi chương nhanh
          this.populateLiveChapterSelect();

          this.updateRoomBar();
          this.renderMembers();
          this.renderMessages(msg.messages || []);
          VoiceChat.updateBtnUI();

          // Nếu có thành viên đang bật mic trong phòng, chủ động kết nối để sẵn sàng nghe
          if (State.members && State.members.length > 0) {
            State.members.forEach(m => {
              if (m.id !== State.currentUser?.id && m.voiceActive) {
                VoiceChat.getOrCreatePeer(m.id);
              }
            });
          }

          if (msg.reconnected) {
            showToast(`Đã khôi phục kết nối vào phòng ${msg.roomId}! (${State.members.length}/10 bạn)`);
          } else {
            showToast(`Đã vào phòng ${msg.roomId} (${State.members.length}/10 bạn)`);
          }
          Sound.shuffle();

          // Nếu phòng đang có bài làm dở thì đồng bộ và vào thẳng màn hình Quiz ngay!
          if (msg.quizState && msg.quizState.questions && msg.quizState.questions.length > 0) {
            State.examMode = false;
            State.activeMockExamId = null;
            App.syncQuizModeUI();
            State.questions = msg.quizState.questions;
            State.currentIndex = msg.quizState.currentIndex || 0;
            State.userAnswers = msg.quizState.userAnswers || {};
            State.chapterTitle = msg.quizState.chapterTitle || 'Phòng Live';
            document.getElementById('quizChapter').textContent = State.chapterTitle;

            App.switchView('quiz');
            App.renderCurrentQuestion();
            App.updateDrawerGrid();
            QuestionTimer.start(State.liveTimerSeconds);
          } else if (!msg.reconnected) {
            // Phòng vừa tạo chưa có câu hỏi -> tự động khởi động ngay bộ câu hỏi của môn đã chọn để cả phòng vào làm bài luôn!
            const courses = window.COURSES_DATA || window.SUBJECTS_DATA || [];
            if (!State.currentSubjectId && courses[0]) {
              State.currentSubjectId = courses[0].id;
            }
            App.startQuiz('all');
          }
          break;
        }

        case 'user_status_changed':
        case 'user_activity_changed': {
          State.members = msg.members || [];
          this.updateRoomBar();
          this.renderMembers();
          if (msg.message) {
            this.addSystemMessage(msg.message);
            showToast(msg.message);
          }
          break;
        }

        case 'kicked_by_host': {
          this.manualLeave = true;
          this.stopHeartbeat();
          if (this.reconnectTimer) {
            clearTimeout(this.reconnectTimer);
            this.reconnectTimer = null;
          }
          VoiceChat.leaveVoice();
          QuestionTimer.hide();
          FloatingChat.closeWindow();
          LiveMeme.reset();
          if (this.ws) {
            const oldWs = this.ws;
            this.ws = null;
            oldWs.onopen = oldWs.onmessage = oldWs.onclose = oldWs.onerror = null;
            try { oldWs.close(4004, 'Kicked'); } catch (e) {}
          }
          this.connected = false;
          State.liveMode = false;
          State.roomId = null;
          this.updateRoomBar();
          const kickMsg = msg.message || 'Bạn đã bị Chủ phòng mời ra khỏi phòng Live.';
          showToast(kickMsg);
          alert(kickMsg);
          Router.navigate('/live');
          break;
        }

        case 'user_kicked': {
          State.members = msg.members || [];
          if (msg.userId) VoiceChat.removePeer(msg.userId);
          if (msg.newHostId && State.currentUser && msg.newHostId === State.currentUser.id) {
            State.currentUser.isHost = true;
          }
          this.updateRoomBar();
          this.renderMembers();
          if (msg.message) {
            this.addSystemMessage(msg.message);
            showToast(msg.message);
          }
          break;
        }

        case 'host_transferred': {
          State.members = msg.members || [];
          if (State.currentUser) {
            State.currentUser.isHost = (msg.newHostId === State.currentUser.id);
          }
          this.updateRoomBar();
          this.renderMembers();
          if (msg.message) {
            this.addSystemMessage(msg.message);
            showToast(msg.message);
          }
          break;
        }

        case 'user_joined': {
          State.members = msg.members || [];
          this.updateRoomBar();
          this.renderMembers();
          showToast(msg.message);
          this.addSystemMessage(msg.message);
          Sound.shuffle();
          if (msg.user && msg.user.id !== State.currentUser?.id && VoiceChat.joined) {
            VoiceChat.getOrCreatePeer(msg.user.id);
          }
          break;
        }

        case 'user_left': {
          State.members = msg.members || [];
          if (msg.userId) VoiceChat.removePeer(msg.userId);
          if (msg.newHostId && State.currentUser && msg.newHostId === State.currentUser.id) {
            State.currentUser.isHost = true;
          }
          this.updateRoomBar();
          this.renderMembers();
          showToast(msg.message);
          this.addSystemMessage(msg.message);
          break;
        }

        case 'quiz_started': {
          if (msg.quizState && msg.quizState.subjectId) {
            State.currentSubjectId = msg.quizState.subjectId;
            localStorage.setItem('sh_current_subject', msg.quizState.subjectId);
          }
          State.questions = msg.quizState.questions;
          State.currentIndex = msg.quizState.currentIndex || 0;
          State.userAnswers = msg.quizState.userAnswers || {};
          State.chapterTitle = msg.quizState.chapterTitle;
          State.liveModeType = msg.quizState.mode || 'coop';
          State.liveTimerSeconds = msg.quizState.timerSeconds !== undefined ? msg.quizState.timerSeconds : 0;
          State.members = msg.members || State.members;

          document.getElementById('quizChapter').textContent = State.chapterTitle;
          this.updateRoomBar();
          this.renderMembers();

          const modeText = State.liveModeType === 'versus' ? 'Versus (Đấu điểm)' : 'Co-op (Cùng làm)';
          this.showSyncBanner(`🚀 ${msg.userName} đã bắt đầu bài thi [${modeText}]: ${State.chapterTitle}`);

          App.switchView('quiz');
          App.renderCurrentQuestion();
          App.updateDrawerGrid();
          QuestionTimer.start(State.liveTimerSeconds);
          LiveMeme.reset();
          Sound.shuffle();
          break;
        }

        case 'option_selected': {
          // Co-op mode: Một người chọn cả phòng chọn theo
          const letters = ['A', 'B', 'C', 'D'];
          State.userAnswers[msg.qIndex] = {
            selectedIndex: msg.optIndex,
            isCorrect: msg.isCorrect,
            selectedBy: msg.userName
          };
          State.members = msg.members || State.members;
          this.renderMembers();

          this.showSyncBanner(`⚡ ${msg.userName} đã chọn đáp án ${letters[msg.optIndex]} (${msg.isCorrect ? 'ĐÚNG' : 'CHƯA ĐÚNG'})`);

          if (msg.isCorrect) Sound.correct();
          else Sound.wrong();

          App.renderCurrentQuestion();
          App.updateDrawerGrid();
          LiveMeme.checkAndShow();
          break;
        }

        case 'versus_answer_recorded': {
          // Versus mode: Cập nhật trạng thái người đã trả lời & điểm số
          State.members = msg.members || State.members;
          this.renderMembers();

          if (msg.userId !== State.currentUser?.id) {
            this.showSyncBanner(`⚡ ${msg.userName} đã nộp câu trả lời!`);
          }

          if (msg.allAnswered) {
            QuestionTimer.stop();
            Leaderboard.show(msg.playerAnswers);
            Sound.streak();
          }
          break;
        }

        case 'question_navigated': {
          State.currentIndex = msg.qIndex;
          State.members = msg.members || State.members;
          this.renderMembers();
          this.showSyncBanner(`👉 ${msg.userName} đã chuyển sang câu ${msg.qIndex + 1}`);
          App.renderCurrentQuestion();
          App.updateDrawerGrid();
          QuestionTimer.start(State.liveTimerSeconds);
          break;
        }

        case 'quiz_shuffled': {
          State.questions = msg.questions;
          State.currentIndex = 0;
          State.userAnswers = {};
          State.members = msg.members || State.members;
          this.renderMembers();
          this.showSyncBanner(`🔀 ${msg.userName} đã xáo trộn câu hỏi và đáp án!`);
          Sound.shuffle();
          App.renderCurrentQuestion();
          App.updateDrawerGrid();
          QuestionTimer.start(State.liveTimerSeconds);
          break;
        }

        case 'chat_broadcast': {
          this.appendMessage(msg.message);
          if (!FloatingChat.isOpen || FloatingChat.isMinimized) {
            FloatingChat.unreadCount++;
            FloatingChat.updateBadges();
            FloatingChat.showPreview(msg.message);
            if (msg.message.userId !== State.currentUser?.id) {
              Sound.playTone(800, 'sine', 0.1, 0, 0.08);
            }
          }
          break;
        }

        case 'reaction_broadcast': {
          this.showFloatingReaction(msg.emoji, msg.userName);
          break;
        }

        case 'voice_signal': {
          VoiceChat.handleSignal(msg.senderUserId, msg.signal);
          break;
        }

        case 'voice_mute_changed': {
          State.members = msg.members || State.members;
          this.renderMembers();
          if (msg.voiceActive && msg.userId !== State.currentUser?.id) {
            VoiceChat.getOrCreatePeer(msg.userId);
          }
          break;
        }

        case 'admin_broadcast': {
          showToast(`📢 THÔNG BÁO TỪ ADMIN: ${msg.message}`);
          this.showSyncBanner(`📢 [ADMIN]: ${msg.message}`);
          break;
        }

        case 'error': {
          alert(msg.message);
          this.exitLiveMode();
          break;
        }
      }
    },

    showSyncBanner(text) {
      const banner = document.getElementById('liveSyncBanner');
      if (!banner) return;
      banner.innerHTML = `<span class="material-symbols-rounded">sync</span> ${text}`;
      banner.classList.remove('hidden');
      clearTimeout(this.bannerTimer);
      this.bannerTimer = setTimeout(() => {
        banner.classList.add('hidden');
      }, 4000);
    },

    updateRoomBar() {
      const bar = document.getElementById('liveRoomBar');
      const floatBtn = document.getElementById('floatingChatBtn');
      const modeBadge = document.getElementById('liveModeBadge');
      const lbBtn = document.getElementById('showLeaderboardBtn');
      if (!bar) return;

      if (State.liveMode) {
        bar.classList.remove('hidden');
        if (floatBtn) floatBtn.classList.remove('hidden');
        document.getElementById('liveRoomCode').textContent = `PHÒNG: ${State.roomId}`;
        document.getElementById('liveMembersCount').textContent = `(${State.members.length}/10 bạn)`;
        const cCount = document.getElementById('chatMembersCount');
        if (cCount) cCount.textContent = State.members.length;

        if (modeBadge) {
          const isVersus = State.liveModeType === 'versus';
          const timerLabel = (State.liveTimerSeconds && State.liveTimerSeconds > 0) ? `${State.liveTimerSeconds}s/câu` : 'Không giới hạn ♾️';
          modeBadge.textContent = `${isVersus ? 'Versus (Đấu điểm)' : 'Co-op (Học chung)'} • ${timerLabel}`;
          modeBadge.className = 'live-mode-badge ' + (isVersus ? 'versus' : '');
        }

        if (lbBtn) {
          if (State.liveModeType === 'versus') lbBtn.classList.remove('hidden');
          else lbBtn.classList.add('hidden');
        }
      } else {
        bar.classList.add('hidden');
        if (floatBtn) floatBtn.classList.add('hidden');
        if (lbBtn) lbBtn.classList.add('hidden');
      }
    },

    renderMembers() {
      const container = document.getElementById('liveMembersList');
      if (!container) return;
      container.innerHTML = '';

      const colors = ['#4285f4', '#ea4335', '#fbbc05', '#34a853', '#9b72cb', '#ff6d00', '#00b0ff', '#00c853', '#e91e63', '#795548'];

      State.members.forEach((m, idx) => {
        const isMe = State.currentUser && m.id === State.currentUser.id;
        const isOffline = m.status === 'offline';
        const isAway = m.activity === 'away';
        const isAnswered = m.answerStatus === 'answered';
        const color = colors[idx % colors.length];
        const initial = (m.name || '?').charAt(0).toUpperCase();

        let statusDotClass = 'thinking';
        let statusTitle = 'Đang suy nghĩ';
        if (isOffline) {
          statusDotClass = 'offline';
          statusTitle = 'Mất kết nối (giữ chỗ 90s)';
        } else if (isAway) {
          statusDotClass = 'away';
          statusTitle = 'Đang chuyển tab';
        } else if (isAnswered) {
          statusDotClass = 'answered';
          statusTitle = 'Đã chọn đáp án';
        }

        const avt = document.createElement('div');
        avt.className = 'member-avatar' + (isMe ? ' me' : '') + (isOffline ? ' offline' : '');
        avt.style.backgroundColor = color;
        avt.title = `${m.name}${isMe ? ' (Bạn)' : ''} — ${statusTitle}${m.isHost ? ' [Host]' : ''}`;

        const crownHtml = m.isHost ? '<span class="host-crown" title="Host phòng">👑</span>' : '';
        const voiceHtml = m.voiceActive ? `<span class="voice-badge ${m.voiceMuted ? 'muted' : ''}" title="${m.voiceMuted ? 'Mic đang tắt' : 'Đang bật mic'}">${m.voiceMuted ? '🔇' : '🎙️'}</span>` : '';
        const streakHtml = (State.liveModeType === 'versus' && m.streak >= 2) ? `<span class="streak-pill">🔥${m.streak}</span>` : '';

        const isHostMe = !!(State.currentUser && State.currentUser.isHost);
        const kickBtnHtml = (isHostMe && !isMe)
          ? `<button type="button" class="member-kick-btn" title="Kick ${m.name} khỏi phòng">×</button>`
          : '';

        avt.innerHTML = `
          ${crownHtml}
          ${voiceHtml}
          ${kickBtnHtml}
          <span>${initial}</span>
          <span class="status-dot ${statusDotClass}"></span>
          ${streakHtml}
        `;

        if (isHostMe && !isMe) {
          const kickBtn = avt.querySelector('.member-kick-btn');
          if (kickBtn) {
            kickBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              if (confirm(`Bạn có chắc muốn kick "${m.name}" ra khỏi phòng Live?`)) {
                this.send({ type: 'host_kick_member', targetUserId: m.id });
              }
            });
          }
        }

        container.appendChild(avt);
      });
    },

    renderMessages(messages) {
      const box = document.getElementById('chatMessages');
      if (!box) return;
      box.innerHTML = '';
      messages.forEach(m => this.appendMessage(m));
    },

    appendMessage(m) {
      const box = document.getElementById('chatMessages');
      if (!box) return;

      const isMe = State.currentUser && m.userId === State.currentUser.id;
      const bubble = document.createElement('div');
      bubble.className = `chat-bubble ${isMe ? 'mine' : 'theirs'}`;

      if (!isMe) {
        const sender = document.createElement('span');
        sender.className = 'chat-sender';
        sender.textContent = m.userName;
        bubble.appendChild(sender);
      }

      const text = document.createElement('div');
      text.className = 'chat-text';
      text.textContent = m.text;
      bubble.appendChild(text);

      const time = document.createElement('span');
      time.className = 'chat-time';
      time.textContent = m.time;
      bubble.appendChild(time);

      box.appendChild(bubble);
      box.scrollTop = box.scrollHeight;
    },

    addSystemMessage(text) {
      const box = document.getElementById('chatMessages');
      if (!box) return;
      const el = document.createElement('div');
      el.className = 'chat-sys-msg';
      el.textContent = text;
      box.appendChild(el);
      box.scrollTop = box.scrollHeight;
    },

    sendChatMessage(text) {
      if (!text.trim()) return;
      this.send({
        type: 'chat_message',
        text: text
      });
    },

    sendReaction(emoji) {
      this.send({
        type: 'send_reaction',
        emoji: emoji
      });
      this.showFloatingReaction(emoji, 'Bạn');
    },

    showFloatingReaction(emoji, userName) {
      const overlay = document.getElementById('reactionOverlay');
      if (!overlay) return;

      const item = document.createElement('div');
      item.className = 'floating-reaction';
      item.textContent = emoji;
      item.style.left = `${Math.floor(Math.random() * 60) + 20}%`;
      overlay.appendChild(item);

      setTimeout(() => item.remove(), 2500);
    },

    exitLiveMode() {
      this.manualLeave = true;
      this.stopHeartbeat();
      if (this.reconnectTimer) {
        clearTimeout(this.reconnectTimer);
        this.reconnectTimer = null;
      }
      VoiceChat.leaveVoice();
      QuestionTimer.hide();
      FloatingChat.closeWindow();
      LiveMeme.reset();

      if (this.ws) {
        const oldWs = this.ws;
        this.send({ type: 'leave_room' });
        this.ws = null;
        oldWs.onopen = null;
        oldWs.onmessage = null;
        oldWs.onclose = null;
        oldWs.onerror = null;
        try { oldWs.close(1000, 'Manual leave'); } catch (e) {}
      }
      this.connected = false;
      State.liveMode = false;
      State.roomId = null;
      this.updateRoomBar();
      showToast('Đã rời khỏi phòng học Live.');
      Router.navigate('/live');
    }
  };

  // --- Admin Management System (Mật khẩu: 211008) ---
  const AdminPanel = {
    adminKey: localStorage.getItem('sh_admin_key') || null,
    brandClickCount: 0,
    brandClickTimer: null,

    init() {
      // 1. Nút ẩn góc màn hình
      const secretBtn = document.getElementById('secretAdminTrigger');
      if (secretBtn) {
        secretBtn.addEventListener('click', () => this.promptLogin());
      }

      // 2. Nhấp 5 lần liên tiếp vào logo thương hiệu để mở Admin
      const brandLogo = document.querySelector('.topbar-brand');
      if (brandLogo) {
        brandLogo.addEventListener('click', () => {
          this.brandClickCount++;
          clearTimeout(this.brandClickTimer);
          if (this.brandClickCount >= 5) {
            this.brandClickCount = 0;
            this.promptLogin();
          } else {
            this.brandClickTimer = setTimeout(() => {
              this.brandClickCount = 0;
            }, 3000);
          }
        });
      }

      // 3. Phím tắt bí mật: Ctrl + Shift + A (hoặc Cmd + Shift + A)
      window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toUpperCase() === 'A') {
          e.preventDefault();
          this.promptLogin();
        }
      });

      // 4. Modal Event Listeners
      const closeLoginBtn = document.getElementById('closeAdminLoginModalBtn');
      const cancelLoginBtn = document.getElementById('cancelAdminLoginModalBtn');
      const loginForm = document.getElementById('adminLoginForm');
      if (closeLoginBtn) closeLoginBtn.addEventListener('click', () => this.closeLoginModal());
      if (cancelLoginBtn) cancelLoginBtn.addEventListener('click', () => this.closeLoginModal());

      if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
          e.preventDefault();
          this.handleLogin();
        });
      }

      const closeDashBtn = document.getElementById('closeAdminDashboardBtn');
      const refreshBtn = document.getElementById('refreshAdminDataBtn');
      if (closeDashBtn) closeDashBtn.addEventListener('click', () => this.closeDashboard());
      if (refreshBtn) refreshBtn.addEventListener('click', () => this.fetchData());

      // 5. Chuyển đổi các Tab quản trị
      document.querySelectorAll('.admin-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const tab = btn.dataset.tab;
          this.switchTab(tab);
        });
      });

      // 6. Form cấm truy cập
      const banForm = document.getElementById('adminBanForm');
      if (banForm) {
        banForm.addEventListener('submit', (e) => {
          e.preventDefault();
          this.handleBanSubmit();
        });
      }

      // 7. Form phát thông báo
      const broadcastForm = document.getElementById('adminBroadcastForm');
      if (broadcastForm) {
        broadcastForm.addEventListener('submit', (e) => {
          e.preventDefault();
          this.handleBroadcastSubmit();
        });
      }
    },

    promptLogin() {
      if (this.adminKey === '211008') {
        this.openDashboard();
        return;
      }
      const modal = document.getElementById('adminLoginModal');
      const input = document.getElementById('adminPasswordInput');
      const err = document.getElementById('adminLoginError');
      if (err) err.classList.add('hidden');
      if (input) input.value = '';
      if (modal) modal.classList.remove('hidden');
      if (input) setTimeout(() => input.focus(), 120);
    },

    closeLoginModal() {
      const modal = document.getElementById('adminLoginModal');
      if (modal) modal.classList.add('hidden');
    },

    async handleLogin() {
      const input = document.getElementById('adminPasswordInput');
      const err = document.getElementById('adminLoginError');
      const pass = (input?.value || '').trim();

      if (pass !== '211008') {
        if (err) {
          err.textContent = 'Mật khẩu quản trị viên không chính xác!';
          err.classList.remove('hidden');
        }
        return;
      }

      try {
        const res = await fetch('/api/admin/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password: pass })
        });
        const data = await res.json();
        if (data.success) {
          this.adminKey = pass;
          localStorage.setItem('sh_admin_key', pass);
          this.closeLoginModal();
          this.openDashboard();
          showToast('🛡️ Chào mừng bạn vào Bảng Quản Trị Hệ Thống!');
        } else {
          if (err) {
            err.textContent = data.message || 'Mật khẩu sai!';
            err.classList.remove('hidden');
          }
        }
      } catch (e) {
        if (pass === '211008') {
          this.adminKey = pass;
          this.closeLoginModal();
          this.openDashboard();
        }
      }
    },

    openDashboard() {
      const modal = document.getElementById('adminDashboardModal');
      if (modal) modal.classList.remove('hidden');
      this.fetchData();
    },

    closeDashboard() {
      const modal = document.getElementById('adminDashboardModal');
      if (modal) modal.classList.add('hidden');
    },

    switchTab(tabName) {
      document.querySelectorAll('.admin-tab-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.tab === tabName);
      });
      document.querySelectorAll('.admin-tab-pane').forEach(p => {
        p.classList.remove('active');
      });
      const target = document.getElementById('adminPane' + tabName.charAt(0).toUpperCase() + tabName.slice(1));
      if (target) target.classList.add('active');
    },

    async fetchData() {
      if (!this.adminKey) return;
      try {
        const res = await fetch('/api/admin/stats', {
          headers: { 'x-admin-key': this.adminKey }
        });
        const data = await res.json();
        if (data.success) {
          this.renderStats(data);
        }
      } catch (e) {
        console.error('[Admin Fetch Error]', e);
      }
    },

    renderStats(data) {
      const { stats, recentVisitors, bannedRecords, activeRooms } = data;

      // 1. Chỉ số tổng quan
      const elOnline = document.getElementById('statOnlineUsers');
      const elTotal = document.getElementById('statTotalRequests');
      const elIps = document.getElementById('statUniqueIps');
      const elUptime = document.getElementById('statUptime');
      if (elOnline) elOnline.textContent = stats.onlineUsersCount || 0;
      if (elTotal) elTotal.textContent = `${stats.pageViews || 0} views / ${stats.totalRequests || 0} reqs`;
      if (elIps) elIps.textContent = stats.uniqueIpsCount || 0;
      if (elUptime) elUptime.textContent = `${stats.uptime || '0s'} • ${stats.memoryUsageMB || 0} MB RAM`;

      // 2. Bảng 50 phiên truy cập gần nhất
      const tbVisitors = document.getElementById('adminVisitorsTableBody');
      if (tbVisitors) {
        if (!recentVisitors || recentVisitors.length === 0) {
          tbVisitors.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:20px; color:var(--text-2);">Chưa có phiên truy cập nào được ghi nhận.</td></tr>';
        } else {
          tbVisitors.innerHTML = recentVisitors.map(v => `
            <tr>
              <td><span style="font-size:12px; color:var(--text-2);">${v.time} (${v.date})</span></td>
              <td><b style="font-family:monospace; color:var(--primary); font-size:13px;">${v.ip}</b></td>
              <td>${v.device} • <span style="color:var(--text-2); font-size:11.5px;">${v.browser}</span></td>
              <td><code style="font-size:11.5px; background:var(--surface-2); padding:2px 6px; border-radius:4px;">${v.path}</code></td>
              <td>
                <button type="button" class="btn outline sm" style="padding:2px 8px; font-size:11.5px; border-color:#ea4335; color:#ea4335;" onclick="window._adminQuickBan('${v.ip}')">
                  🚫 Cấm IP
                </button>
              </td>
            </tr>
          `).join('');
        }
      }

      // 3. Danh sách cấm truy cập
      const bBadge = document.getElementById('bannedCountBadge');
      if (bBadge) bBadge.textContent = bannedRecords ? bannedRecords.length : 0;
      const tbBanned = document.getElementById('adminBannedTableBody');
      if (tbBanned) {
        if (!bannedRecords || bannedRecords.length === 0) {
          tbBanned.innerHTML = '<tr><td colspan="4" style="text-align:center; padding:20px; color:var(--text-2);">Chưa có IP hay User ID nào trong danh sách cấm.</td></tr>';
        } else {
          tbBanned.innerHTML = bannedRecords.map(b => `
            <tr>
              <td><b style="font-family:monospace; color:#ef4444; font-size:13px;">${b.ip || b.userId || 'Không rõ'}</b></td>
              <td>${b.reason || 'N/A'}</td>
              <td><span style="font-size:12px; color:var(--text-2);">${b.bannedAt || ''}</span></td>
              <td>
                <button type="button" class="btn outline sm" style="padding:2px 8px; font-size:11.5px; border-color:#34a853; color:#34a853;" onclick="window._adminUnban('${b.id}', '${b.ip || ''}', '${b.userId || ''}')">
                  ✓ Gỡ cấm
                </button>
              </td>
            </tr>
          `).join('');
        }
      }

      // 4. Phòng Live
      const rBadge = document.getElementById('adminLiveRoomsCountBadge');
      if (rBadge) rBadge.textContent = `${activeRooms ? activeRooms.length : 0} phòng`;
      const roomsContainer = document.getElementById('adminLiveRoomsList');
      if (roomsContainer) {
        if (!activeRooms || activeRooms.length === 0) {
          roomsContainer.innerHTML = '<div style="text-align:center; color:var(--text-2); padding:30px;">Hiện không có phòng nào đang mở.</div>';
        } else {
          roomsContainer.innerHTML = activeRooms.map(r => `
            <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:14px; margin-bottom:10px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; flex-wrap:wrap; gap:8px;">
                <div style="display:flex; align-items:center; gap:8px;">
                  <span class="room-code-badge">PHÒNG: ${r.id}</span>
                  <span style="font-size:13.5px; font-weight:600;">${r.subjectTitle}</span>
                  <span style="font-size:12px; color:var(--text-2);">(${r.memberCount}/10 bạn)</span>
                </div>
                <button type="button" class="btn outline sm" style="border-color:#ea4335; color:#ea4335; font-size:12px; padding:3px 10px;" onclick="window._adminCloseRoom('${r.id}')">
                  Đóng phòng này
                </button>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">
                ${r.members.map(m => `
                  <span style="display:inline-flex; align-items:center; gap:6px; background:var(--surface-2); padding:4px 10px; border-radius:99px; font-size:12px; border:1px solid var(--border);">
                    <b>${m.name}</b> ${m.isHost ? '👑' : ''} <span style="font-family:monospace; color:var(--text-2); font-size:11px;">(${m.ip})</span>
                    <button type="button" style="background:none; border:none; color:#ea4335; cursor:pointer; padding:0 2px; font-weight:bold;" title="Kick bạn này" onclick="window._adminKickUser('${r.id}', '${m.id}')">✕</button>
                  </span>
                `).join('')}
              </div>
            </div>
          `).join('');
        }
      }
    },

    async handleBanSubmit() {
      const ipInput = document.getElementById('banIpInput');
      const reasonInput = document.getElementById('banReasonInput');
      const ip = (ipInput?.value || '').trim();
      const reason = (reasonInput?.value || '').trim() || 'Quản Trị Viên cấm';

      if (!ip) {
        showToast('Vui lòng nhập địa chỉ IP hoặc User ID để cấm!');
        return;
      }

      try {
        const res = await fetch('/api/admin/ban', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-key': this.adminKey
          },
          body: JSON.stringify({ ip, reason })
        });
        const data = await res.json();
        if (data.success) {
          showToast(`🚫 Đã đưa IP ${ip} vào danh sách cấm!`);
          if (ipInput) ipInput.value = '';
          this.fetchData();
        }
      } catch (e) {
        showToast('Lỗi khi cấm IP!');
      }
    },

    async handleBroadcastSubmit() {
      const input = document.getElementById('adminBroadcastInput');
      const msg = (input?.value || '').trim();
      if (!msg) {
        showToast('Vui lòng nhập nội dung thông báo!');
        return;
      }

      try {
        const res = await fetch('/api/admin/broadcast', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-key': this.adminKey
          },
          body: JSON.stringify({ message: msg })
        });
        const data = await res.json();
        if (data.success) {
          showToast('📢 Đã phát thông báo thành công tới tất cả người dùng online!');
          if (input) input.value = '';
        }
      } catch (e) {
        showToast('Lỗi khi gửi thông báo!');
      }
    }
  };

  // Các hàm toàn cục cho thao tác nhanh trong Admin
  window._adminQuickBan = (ip) => {
    if (confirm(`Bạn có chắc chắn muốn CẤM truy cập địa chỉ IP ${ip} không?`)) {
      fetch('/api/admin/ban', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-key': AdminPanel.adminKey || '211008' },
        body: JSON.stringify({ ip, reason: 'Quản trị viên cấm nhanh' })
      }).then(() => {
        showToast(`🚫 Đã cấm IP ${ip}!`);
        AdminPanel.fetchData();
      });
    }
  };

  window._adminUnban = (banId, ip, userId) => {
    fetch('/api/admin/unban', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-key': AdminPanel.adminKey || '211008' },
      body: JSON.stringify({ banId, ip, userId })
    }).then(() => {
      showToast(`✓ Đã gỡ cấm thành công!`);
      AdminPanel.fetchData();
    });
  };

  window._adminCloseRoom = (roomId) => {
    if (confirm(`Bạn có chắc chắn muốn buộc ĐÓNG phòng ${roomId}?`)) {
      fetch('/api/admin/close-room', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-key': AdminPanel.adminKey || '211008' },
        body: JSON.stringify({ roomId, reason: 'Quản trị viên đóng phòng' })
      }).then(() => {
        showToast(`Đã đóng phòng ${roomId}!`);
        AdminPanel.fetchData();
      });
    }
  };

  window._adminKickUser = (roomId, userId) => {
    fetch('/api/admin/kick', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-key': AdminPanel.adminKey || '211008' },
      body: JSON.stringify({ roomId, userId, reason: 'Admin kick' })
    }).then(() => {
      showToast(`Đã kick người dùng khỏi phòng!`);
      AdminPanel.fetchData();
    });
  };

  // --- Auto-generate Deterministic Pre-Shuffled Mock Exams for ALL Courses ---
  function hashCourseSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    return function () {
      let t = (seed += 0x6D2B79F5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seededShuffle(arr, rng) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function ensureAllCoursesMockExams() {
    const courses = window.COURSES_DATA || window.SUBJECTS_DATA || [];
    courses.forEach(course => {
      if (Array.isArray(course.mockExams) && course.mockExams.length > 0) return;

      const allQs = [];
      (course.chapters || []).forEach((ch, chIdx) => {
        (ch.questions || []).forEach((q, qIdx) => {
          // Ensure unique key per question across chapters
          const uid = (q.n !== undefined && allQs.every(x => x.n !== q.n)) ? q.n : (chIdx * 1000 + qIdx + 1);
          if (q._uid === undefined) q._uid = uid;
          allQs.push({ q, ch, uid: q._uid });
        });
      });

      const totalQ = allQs.length;
      if (totalQ === 0) {
        course.mockExams = [];
        return;
      }

      const rng = mulberry32(hashCourseSeed(course.id || course.title || 'course'));
      const numExams = totalQ >= 50 ? 25 : Math.min(10, Math.max(3, totalQ));
      const perExam = Math.min(50, totalQ);
      const exams = [];

      for (let eIdx = 1; eIdx <= numExams; eIdx++) {
        let picked = [];
        if (course.chapters.length > 1 && totalQ >= perExam) {
          // Sample balanced across chapters when possible
          const baseQuota = Math.floor(perExam / course.chapters.length);
          const usedUids = new Set();
          course.chapters.forEach(ch => {
            const shuffled = seededShuffle(ch.questions, rng);
            const take = Math.min(baseQuota, shuffled.length);
            for (let i = 0; i < take; i++) {
              picked.push(shuffled[i]);
              usedUids.add(shuffled[i]._uid);
            }
          });
          if (picked.length < perExam) {
            const remaining = seededShuffle(
              allQs.filter(x => !usedUids.has(x.uid)).map(x => x.q),
              rng
            );
            picked = picked.concat(remaining.slice(0, perExam - picked.length));
          }
        } else {
          picked = seededShuffle(allQs.map(x => x.q), rng).slice(0, perExam);
        }

        picked = seededShuffle(picked, rng).map(q => ({
          n: q._uid,
          p: seededShuffle([0, 1, 2, 3].slice(0, q.o.length), rng)
        }));

        exams.push({
          id: `${course.id}_de_${eIdx}`,
          num: eIdx,
          title: `Đề thi thử số ${eIdx}`,
          questionCount: picked.length,
          items: picked
        });
      }

      course.mockExams = exams;
    });
  }

  // --- Unified 4-Level SPA Hash Router ---
  // Routes:
  //   #/                              -> Cấp 1: Trang chủ (Danh sách môn học)
  //   #/course/:courseId              -> Cấp 2: Trang tổng quan môn học (2 thẻ chế độ)
  //   #/course/:courseId/study        -> Cấp 3: Trang Ôn tập tổng hợp (Lọc chương + Phân trang)
  //   #/course/:courseId/exams        -> Cấp 4A: Trang Danh sách Đề thi thử
  //   #/course/:courseId/exam/:examId -> Cấp 4B: Trang Làm bài thi thử
  //   #/live                          -> Sảnh Phòng Live 10 người
  const Router = {
    currentPath: '/',

    init() {
      window.addEventListener('hashchange', () => this.resolve());
      this.resolve();
    },

    navigate(path, replace = false) {
      const normalized = path.startsWith('/') ? path : '/' + path;
      const targetHash = '#' + normalized;
      if (window.location.hash === targetHash) {
        this.resolve();
        return;
      }
      if (replace) {
        window.location.replace(targetHash);
      } else {
        window.location.hash = targetHash;
      }
    },

    getPath() {
      const raw = window.location.hash || '#/';
      const cleaned = raw.replace(/^#/, '') || '/';
      return cleaned.startsWith('/') ? cleaned : '/' + cleaned;
    },

    resolve() {
      const path = this.getPath();
      this.currentPath = path;
      const parts = path.split('/').filter(Boolean).map(decodeURIComponent);

      // #/ -> Cấp 1: Trang chủ
      if (parts.length === 0) {
        State.examMode = false;
        State.activeMockExamId = null;
        App.syncQuizModeUI();
        App.switchView('home');
        return;
      }

      // #/live -> Sảnh Phòng Live
      if (parts[0] === 'live') {
        State.examMode = false;
        App.syncQuizModeUI();
        App.switchView('liveLobby');
        return;
      }

      // #/course/:courseId[/study | /exams | /exam/:examId]
      if (parts[0] === 'course' && parts[1]) {
        const courseId = parts[1];
        const courses = window.COURSES_DATA || window.SUBJECTS_DATA || [];
        const course = courses.find(c => c.id === courseId);
        if (!course) {
          this.navigate('/', true);
          return;
        }

        if (State.currentSubjectId !== course.id) {
          State.currentSubjectId = course.id;
          State.studyBankFilter = 'all';
          State.studyBankSearch = '';
          State.studyBankPage = 1;
        }
        Sidebar.renderSubjectList();

        // Cấp 2: Tổng quan môn học
        if (parts.length === 2) {
          State.examMode = false;
          State.activeMockExamId = null;
          App.syncQuizModeUI();
          App.switchView('courseOverview');
          return;
        }

        // Cấp 3: Trang Ôn tập tổng hợp
        if (parts[2] === 'study') {
          State.examMode = false;
          State.activeMockExamId = null;
          App.syncQuizModeUI();
          App.switchView('courseStudy');
          return;
        }

        // Cấp 4A: Trang Danh sách Đề thi thử
        if (parts[2] === 'exams') {
          State.examMode = false;
          State.activeMockExamId = null;
          App.syncQuizModeUI();
          App.switchView('courseExams');
          return;
        }

        // Cấp 4B: Trang Làm bài thi thử (route riêng theo từng đề, hỗ trợ /end hoặc /instant)
        if (parts[2] === 'exam' && parts[3]) {
          const revealMode = parts[4] === 'instant' ? 'instant' : 'end';
          App.startMockExam(parts[3], true, revealMode);
          return;
        }
      }

      // Fallback về Trang chủ
      this.navigate('/', true);
    }
  };

  // --- Focus / Anti-Sleep System (Chống buồn ngủ: Idle Alarm, Beta/Noise Audio, Pomodoro, TTS, Combo) ---
  const FocusWakeup = {
    idleEnabled: false,
    idleThresholdSec: 45,
    lastActivityAt: Date.now(),
    idleWatcher: null,
    wakeOverlayOpen: false,

    audioMode: 'off', // 'off' | 'beta' | 'pink' | 'brown'
    audioVolume: 0.35,
    audioCtx: null,
    audioNodes: [],
    masterGain: null,

    pomoWorkMin: 20,
    pomoBreakMin: 3,
    pomoRunning: false,
    pomoPhase: 'work', // 'work' | 'break'
    pomoLeftSec: 20 * 60,
    pomoInterval: null,

    autoTts: false,
    ttsAudio: null,
    ttsRunId: 0,
    comboStreak: 0,
    comboTimer: null,

    init() {
      const btn = document.getElementById('antiSleepBtn');
      const modal = document.getElementById('antiSleepModal');
      const closeBtn = document.getElementById('closeAntiSleepModal');
      if (btn && modal) btn.addEventListener('click', () => modal.classList.remove('hidden'));
      if (closeBtn && modal) closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
      if (modal) {
        modal.addEventListener('click', (e) => {
          if (e.target === modal) modal.classList.add('hidden');
        });
      }

      // 1. Idle Wake-up Toggle & Threshold
      const idleToggle = document.getElementById('asIdleToggle');
      if (idleToggle) {
        idleToggle.addEventListener('change', (e) => {
          this.idleEnabled = e.target.checked;
          this.lastActivityAt = Date.now();
          this.updateTopbarStatus();
          showToast(this.idleEnabled ? `⚡ Đã bật báo thức chống ngủ gật (${this.idleThresholdSec}s)` : 'Đã tắt báo thức chống ngủ gật');
        });
      }

      const idleGroup = document.getElementById('asIdleSecondsGroup');
      if (idleGroup) {
        idleGroup.addEventListener('click', (e) => {
          const b = e.target.closest('button[data-s]');
          if (!b) return;
          idleGroup.querySelectorAll('button').forEach(x => x.classList.remove('active'));
          b.classList.add('active');
          this.idleThresholdSec = parseInt(b.dataset.s, 10) || 45;
          this.lastActivityAt = Date.now();
        });
      }

      const resetActivity = () => {
        this.lastActivityAt = Date.now();
      };
      ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll'].forEach(ev => {
        window.addEventListener(ev, resetActivity, { passive: true });
      });

      this.idleWatcher = setInterval(() => {
        if (!this.idleEnabled || this.wakeOverlayOpen) return;
        const idleSec = (Date.now() - this.lastActivityAt) / 1000;
        if (idleSec >= this.idleThresholdSec) {
          this.triggerWakeUp(
            'Tỉnh táo nào!',
            `Bạn đã dừng thao tác ${this.idleThresholdSec} giây rồi. Hít sâu một hơi, chớp mắt và làm tiếp câu kế tiếp nhé!`,
            'notifications_active'
          );
        }
      }, 1000);

      // 2. Focus Audio (Beta 16Hz / Pink / Brown Noise)
      const audioGroup = document.getElementById('asAudioGroup');
      if (audioGroup) {
        audioGroup.addEventListener('click', (e) => {
          const b = e.target.closest('button[data-a]');
          if (!b) return;
          audioGroup.querySelectorAll('button').forEach(x => x.classList.remove('active'));
          b.classList.add('active');
          this.setAudioMode(b.dataset.a);
        });
      }

      const volSlider = document.getElementById('asVolumeSlider');
      const volVal = document.getElementById('asVolumeVal');
      if (volSlider) {
        volSlider.addEventListener('input', (e) => {
          const v = parseInt(e.target.value, 10) || 35;
          this.audioVolume = v / 100;
          if (volVal) volVal.textContent = v + '%';
          if (this.masterGain && this.audioCtx) {
            this.masterGain.gain.setTargetAtTime(this.audioVolume * 0.25, this.audioCtx.currentTime, 0.05);
          }
        });
      }

      // 3. Pomodoro
      const pomoPresets = document.getElementById('asPomoPresetGroup');
      if (pomoPresets) {
        pomoPresets.addEventListener('click', (e) => {
          const b = e.target.closest('button[data-m]');
          if (!b) return;
          pomoPresets.querySelectorAll('button').forEach(x => x.classList.remove('active'));
          b.classList.add('active');
          this.pomoWorkMin = parseInt(b.dataset.m, 10) || 20;
          this.pomoBreakMin = parseInt(b.dataset.b, 10) || 3;
          this.resetPomodoro();
        });
      }

      const pomoStartBtn = document.getElementById('asPomoStartBtn');
      const pomoResetBtn = document.getElementById('asPomoResetBtn');
      if (pomoStartBtn) pomoStartBtn.addEventListener('click', () => this.togglePomodoro());
      if (pomoResetBtn) pomoResetBtn.addEventListener('click', () => this.resetPomodoro());

      // 4. Auto TTS & Manual Read button
      const autoTtsToggle = document.getElementById('asAutoTtsToggle');
      if (autoTtsToggle) {
        autoTtsToggle.addEventListener('change', (e) => {
          this.autoTts = e.target.checked;
          if (!this.autoTts) this.stopSpeaking();
          this.updateTopbarStatus();
          showToast(this.autoTts ? '🗣️ Đã bật tự động đọc câu hỏi (Giọng Tiếng Việt chuẩn)' : 'Đã tắt tự động đọc câu hỏi');
        });
      }

      const readBtn = document.getElementById('readQuestionBtn');
      if (readBtn) {
        readBtn.addEventListener('click', () => {
          const q = State.questions[State.currentIndex];
          if (q) this.speakQuestion(q);
        });
      }

      // Quick Light Theme button
      const lightBtn = document.getElementById('asQuickLightBtn');
      if (lightBtn) {
        lightBtn.addEventListener('click', () => {
          App.applyTheme('light');
          showToast('☀️ Đã bật giao diện Sáng giúp mắt tỉnh táo hơn!');
        });
      }

      // Dismiss Wake-up Overlay
      const dismissBtn = document.getElementById('wakeUpDismissBtn');
      if (dismissBtn) {
        dismissBtn.addEventListener('click', () => {
          const ov = document.getElementById('wakeUpOverlay');
          if (ov) ov.classList.add('hidden');
          this.wakeOverlayOpen = false;
          this.lastActivityAt = Date.now();
        });
      }

      this.updatePomoUI();
    },

    playWakeChime() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const freqs = [587.33, 880, 1174.66, 880, 1174.66];
        freqs.forEach((f, i) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(f, ctx.currentTime + i * 0.14);
          g.gain.setValueAtTime(0.22, ctx.currentTime + i * 0.14);
          g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.14 + 0.25);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(ctx.currentTime + i * 0.14);
          osc.stop(ctx.currentTime + i * 0.14 + 0.26);
        });
      } catch (e) {}
    },

    triggerWakeUp(title, msg, iconName = 'notifications_active') {
      this.wakeOverlayOpen = true;
      this.playWakeChime();
      const ov = document.getElementById('wakeUpOverlay');
      const tEl = document.getElementById('wakeUpTitle');
      const mEl = document.getElementById('wakeUpMsg');
      const iEl = document.getElementById('wakeUpIcon');
      if (tEl) tEl.textContent = title;
      if (mEl) mEl.textContent = msg;
      if (iEl) iEl.textContent = iconName;
      if (ov) ov.classList.remove('hidden');
    },

    stopFocusAudio() {
      this.audioNodes.forEach(n => {
        try { if (n.stop) n.stop(); n.disconnect(); } catch (e) {}
      });
      this.audioNodes = [];
      if (this.masterGain) {
        try { this.masterGain.disconnect(); } catch (e) {}
        this.masterGain = null;
      }
    },

    setAudioMode(mode) {
      this.audioMode = mode;
      this.stopFocusAudio();
      if (mode === 'off') {
        this.updateTopbarStatus();
        return;
      }
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!this.audioCtx) this.audioCtx = new AudioCtx();
        if (this.audioCtx.state === 'suspended') this.audioCtx.resume();

        const ctx = this.audioCtx;
        const master = ctx.createGain();
        master.gain.value = this.audioVolume * 0.25;
        master.connect(ctx.destination);
        this.masterGain = master;

        if (mode === 'beta') {
          // Binaural Beta 16Hz: 200Hz Left, 216Hz Right
          const merger = ctx.createChannelMerger(2);
          const oscL = ctx.createOscillator();
          const oscR = ctx.createOscillator();
          oscL.type = 'sine';
          oscR.type = 'sine';
          oscL.frequency.value = 200;
          oscR.frequency.value = 216;
          oscL.connect(merger, 0, 0);
          oscR.connect(merger, 0, 1);
          merger.connect(master);
          oscL.start();
          oscR.start();
          this.audioNodes.push(oscL, oscR, merger);
        } else {
          // Pink or Brown noise buffer
          const bufferSize = ctx.sampleRate * 3;
          const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
          const data = buffer.getChannelData(0);
          if (mode === 'pink') {
            let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
            for (let i = 0; i < bufferSize; i++) {
              const white = Math.random() * 2 - 1;
              b0 = 0.99886 * b0 + white * 0.0555179;
              b1 = 0.99332 * b1 + white * 0.0750759;
              b2 = 0.96900 * b2 + white * 0.1538520;
              b3 = 0.86650 * b3 + white * 0.3104856;
              b4 = 0.55000 * b4 + white * 0.5329522;
              b5 = -0.7616 * b5 - white * 0.0168980;
              data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.05;
              b6 = white * 0.115926;
            }
          } else {
            let lastOut = 0.0;
            for (let i = 0; i < bufferSize; i++) {
              const white = Math.random() * 2 - 1;
              data[i] = (lastOut + (0.02 * white)) / 1.02;
              lastOut = data[i];
              data[i] *= 1.8;
            }
          }
          const src = ctx.createBufferSource();
          src.buffer = buffer;
          src.loop = true;
          src.connect(master);
          src.start();
          this.audioNodes.push(src);
        }
        showToast(mode === 'beta' ? '🎧 Đang phát sóng Beta 16Hz tỉnh táo' : mode === 'pink' ? '🌧️ Đang phát tiếng mưa nhẹ' : '🌊 Đang phát tiếng ồn nâu tập trung');
      } catch (e) {}
      this.updateTopbarStatus();
    },

    togglePomodoro() {
      if (this.pomoRunning) {
        clearInterval(this.pomoInterval);
        this.pomoInterval = null;
        this.pomoRunning = false;
      } else {
        this.pomoRunning = true;
        this.pomoInterval = setInterval(() => {
          this.pomoLeftSec--;
          if (this.pomoLeftSec <= 0) {
            if (this.pomoPhase === 'work') {
              this.pomoPhase = 'break';
              this.pomoLeftSec = this.pomoBreakMin * 60;
              this.triggerWakeUp(
                `Hết ${this.pomoWorkMin} phút rồi!`,
                `Đứng dậy uống một ngụm nước, rửa mặt hoặc vươn vai ${this.pomoBreakMin} phút cho máu lên não tỉnh táo nhé!`,
                'local_cafe'
              );
            } else {
              this.pomoPhase = 'work';
              this.pomoLeftSec = this.pomoWorkMin * 60;
              this.triggerWakeUp(
                'Hết giờ nghỉ!',
                `Bắt đầu phiên học mới ${this.pomoWorkMin} phút thật tập trung nào!`,
                'bolt'
              );
            }
          }
          this.updatePomoUI();
        }, 1000);
      }
      this.updatePomoUI();
    },

    resetPomodoro() {
      clearInterval(this.pomoInterval);
      this.pomoInterval = null;
      this.pomoRunning = false;
      this.pomoPhase = 'work';
      this.pomoLeftSec = this.pomoWorkMin * 60;
      this.updatePomoUI();
    },

    formatClock(sec) {
      const s = Math.max(0, sec);
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    },

    updatePomoUI() {
      const clockEl = document.getElementById('asPomoClock');
      const startBtn = document.getElementById('asPomoStartBtn');
      const formatted = this.formatClock(this.pomoLeftSec);
      if (clockEl) clockEl.textContent = formatted;
      if (startBtn) startBtn.textContent = this.pomoRunning ? 'Tạm dừng' : 'Bắt đầu';
      this.updateTopbarStatus();
    },

    updateTopbarStatus() {
      const btn = document.getElementById('antiSleepBtn');
      const textEl = document.getElementById('antiSleepBtnText');
      const anyActive = this.idleEnabled || this.audioMode !== 'off' || this.pomoRunning || this.autoTts;
      if (btn) btn.classList.toggle('active', anyActive);
      if (textEl) {
        if (this.pomoRunning) {
          textEl.textContent = `${this.pomoPhase === 'break' ? 'Nghỉ ' : ''}${this.formatClock(this.pomoLeftSec)}`;
        } else {
          textEl.textContent = anyActive ? 'Đang bật' : 'Tỉnh táo';
        }
      }
    },

    stopSpeaking() {
      this.ttsRunId++;
      if (this.ttsAudio) {
        try {
          this.ttsAudio.pause();
          this.ttsAudio.src = '';
        } catch (e) {}
        this.ttsAudio = null;
      }
      if (window.speechSynthesis) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
      }
    },

    normalizeViSpeechText(raw) {
      return (raw || '')
        .replace(/<[^>]*>/g, ' ')
        .replace(/\bNST\b/g, 'nhiễm sắc thể')
        .replace(/\bmARN\b/g, 'mờ A Rờ En')
        .replace(/\btARN\b/g, 'tê A Rờ En')
        .replace(/\brARN\b/g, 'rờ A Rờ En')
        .replace(/\bADN\b/g, 'A Đê En')
        .replace(/\bARN\b/g, 'A Rờ En')
        .replace(/5['′]/g, '5 phẩy')
        .replace(/3['′]/g, '3 phẩy')
        .replace(/→/g, ' chuyển thành ')
        .replace(/–|—/g, ', ')
        .replace(/\s+/g, ' ')
        .trim();
    },

    splitSpeechChunks(text, maxLen = 175) {
      if (text.length <= maxLen) return [text];
      const chunks = [];
      let rest = text;
      while (rest.length > maxLen) {
        let cut = -1;
        for (const sep of ['. ', '? ', '; ', ', ', ' ']) {
          const idx = rest.lastIndexOf(sep, maxLen);
          if (idx > 40) {
            cut = idx + sep.length;
            break;
          }
        }
        if (cut === -1) cut = maxLen;
        chunks.push(rest.slice(0, cut).trim());
        rest = rest.slice(cut).trim();
      }
      if (rest) chunks.push(rest);
      return chunks;
    },

    pickBestVietnameseVoice() {
      if (!window.speechSynthesis) return null;
      const voices = window.speechSynthesis.getVoices() || [];
      const viVoices = voices.filter(v => (v.lang || '').toLowerCase().startsWith('vi'));
      if (viVoices.length === 0) return null;
      return (
        viVoices.find(v => /hoaimy|namminh|natural|neural|google/i.test(v.name)) ||
        viVoices[0]
      );
    },

    speakWithBrowserViFallback(plain) {
      const viVoice = this.pickBestVietnameseVoice();
      if (!viVoice) {
        showToast('Trình duyệt không có giọng Tiếng Việt cục bộ và không kết nối được máy chủ đọc.');
        return;
      }
      try {
        const utter = new SpeechSynthesisUtterance(plain);
        utter.voice = viVoice;
        utter.lang = 'vi-VN';
        utter.rate = 1.02;
        window.speechSynthesis.speak(utter);
      } catch (e) {}
    },

    async speakQuestion(q) {
      if (!q) return;
      this.stopSpeaking();
      const runId = this.ttsRunId;
      const plain = this.normalizeViSpeechText(q.text || q.q || '');
      if (!plain) return;

      const chunks = this.splitSpeechChunks(plain, 175);
      for (const chunk of chunks) {
        if (runId !== this.ttsRunId) return;
        const ok = await new Promise((resolve) => {
          const audio = new Audio(`/api/tts?q=${encodeURIComponent(chunk)}`);
          audio.playbackRate = 1.06;
          this.ttsAudio = audio;
          audio.onended = () => resolve(true);
          audio.onerror = () => resolve(false);
          audio.play().catch(() => resolve(false));
        });
        if (!ok) {
          if (runId === this.ttsRunId) {
            this.speakWithBrowserViFallback(plain);
          }
          return;
        }
      }
    },

    onQuestionRender(q) {
      if (this.autoTts && q) {
        this.speakQuestion(q);
      }
    },

    onAnswerResult(isCorrect) {
      const badge = document.getElementById('comboFloatBadge');
      if (isCorrect) {
        this.comboStreak++;
        if (this.comboStreak >= 3 && badge) {
          badge.textContent = `🔥 Combo x${this.comboStreak} liên tiếp!`;
          badge.classList.remove('hidden');
          if (this.comboStreak % 5 === 0) Sound.streak();
          clearTimeout(this.comboTimer);
          this.comboTimer = setTimeout(() => badge.classList.add('hidden'), 2600);
        }
      } else {
        this.comboStreak = 0;
        if (badge) badge.classList.add('hidden');
      }
    }
  };

  // --- Live Room Meme Break (Cứ mỗi 5 câu trong Phòng Live hiện 1 meme ngẫu nhiên đồng bộ cả phòng) ---
  const LiveMeme = {
    shownMilestones: new Set(),
    pendingTimer: null,
    memes: [
      {
        top: 'CẢ NHÓM ĐỨNG HÀNH LANG CHỜ THI',
        bottom: 'NHƯNG TRONG ĐẦU CHỈ CÒN "A ĐÊ EN"',
        photo: 'assets/home-banner.jpg',
        quote: 'Đồng đội có mặt đầy đủ thế này thì 5 câu tiếp theo không trượt phát nào!'
      },
      {
        top: 'KHI ĐỌC ĐỀ THẤY "ĐOẠN OKAZAKI"',
        bottom: 'NÃO: HÌNH NHƯ TÊN NHÂN VẬT ANIME?',
        visual: '🧬🇯🇵🤯',
        bg: 'linear-gradient(135deg, #1e293b 0%, #312e81 100%)',
        quote: 'Nhớ liền nè: Okazaki nằm trên mạch muộn (lagging strand) nhé cả phòng!'
      },
      {
        top: 'LÚC MỚI VÀO PHÒNG LIVE: HỌC NGHIÊM TÚC',
        bottom: 'SAU 5 CÂU: BẬT MIC CƯỜI NHƯ ĐƯỢC MÙA',
        visual: '🎙️😂🔥',
        bg: 'linear-gradient(135deg, #2d1b4e 0%, #1a365d 100%)',
        quote: 'Vừa cười vừa học mới nhớ lâu — sang 5 câu kế tiếp giữ chuỗi xanh nào!'
      },
      {
        top: 'GIẢNG VIÊN: ĐỀ THI BÁM SÁT SLIDE',
        bottom: 'SLIDE: 250 CÂU CHƯƠNG 6 ĐẾN CHƯƠNG 11',
        visual: '📚💀🫠',
        bg: 'linear-gradient(135deg, #3b1d2a 0%, #1f2937 100%)',
        quote: 'Bình tĩnh! Cứ mỗi lần 5 câu là mình gặm xong cả ngân hàng lúc nào không hay!'
      },
      {
        top: 'KHI LAC OPERON KHÔNG CÓ LACTOSE',
        bottom: 'TÔI CŨNG TẮT NÃO Y CHANG VẬY',
        visual: '🔒😴🧪',
        bg: 'linear-gradient(135deg, #132a2e 0%, #1e293b 100%)',
        quote: 'Bật Allolactose lên nào! Gỡ Repressor ra để não phiên mã hết công suất!'
      },
      {
        top: 'BẠN BÈ CHỌN A, MÌNH CHỌN D',
        bottom: 'XONG CẢ HAI CÙNG SAI VÌ ĐÁP ÁN LÀ B',
        visual: '🤡🤝🤡',
        bg: 'linear-gradient(135deg, #3b2314 0%, #1f2430 100%)',
        quote: 'Sai ở phòng Live để vào phòng thi thật không bao giờ dính bẫy nữa!'
      },
      {
        top: 'KHI MẮT BẮT ĐẦU DÍU LẠI LÚC 11H ĐÊM',
        bottom: 'NHƯNG NHỚ RA MAI THI SINH HỌC A1',
        visual: '☕👀⚡',
        bg: 'linear-gradient(135deg, #2b2118 0%, #1e293b 100%)',
        quote: 'Uống ngụm nước, vươn vai 3 giây rồi quẩy tiếp 5 câu tiếp theo!'
      },
      {
        top: 'DNA POLYMERASE: CHỈ CHẠY 5\' → 3\'',
        bottom: 'TÔI: CHỈ CHẠY DEADLINE SÁT GIỜ THI',
        visual: '🏃‍♂️💨🧬',
        bg: 'linear-gradient(135deg, #163020 0%, #1b2432 100%)',
        quote: 'Đã chạy đúng chiều 5\' → 3\' rồi, giữ tốc độ này là điểm A+ trong tầm tay!'
      },
      {
        top: 'THẤY CÂU ĐÁP ÁN DÀI NHẤT ĐỊNH KHOANH',
        bottom: 'NHƯNG ADMIN ĐÃ CÂN BẰNG ĐỘ DÀI RỒI BRO',
        visual: '😎⚖️🚫',
        bg: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)',
        quote: 'Hết đường khoanh lụi rồi, đọc kỹ đề để thành trùm Sinh học thật sự nào!'
      },
      {
        top: 'SỐ LƯỢNG NST CỦA DƯƠNG XỈ ẤN ĐỘ: 1260',
        bottom: 'SỐ TẾ BÀO NÃO CỦA TÔI HIỆN TẠI: 2',
        visual: '🌿🧠📉',
        bg: 'linear-gradient(135deg, #14332b 0%, #1f2937 100%)',
        quote: '2 tế bào nhưng chạy siêu nhanh! Vượt mốc 5 câu quá mượt luôn!'
      },
      {
        top: 'ENZYME CẮT GIỚI HẠN CẮT TẠI TRÌNH TỰ ĐẶC HIỆU',
        bottom: 'CÒN TÔI CẮT GIẤC NGỦ ĐỂ ÔN CUỐI KỲ',
        visual: '✂️🧬🌙',
        bg: 'linear-gradient(135deg, #271c3c 0%, #162235 100%)',
        quote: 'Cố thêm chút nữa thôi, mai thi xong ngủ bù 12 tiếng cho đã!'
      },
      {
        top: 'KHI CẢ PHÒNG ĐOÁN ĐÚNG CÂU KHÓ',
        bottom: 'TỰ NHIÊN THẤY MÌNH GIỐNG NHÀ NOBEL',
        visual: '🏆🔬✨',
        bg: 'linear-gradient(135deg, #2c230f 0%, #1f2937 100%)',
        quote: 'Phong độ đang lên cực cao — tiến thẳng tới mốc 5 câu kế tiếp!'
      },
      {
        top: 'BIẾN TÍNH → GẮN MỒI → KÉO DÀI',
        bottom: '3 BƯỚC PCR CŨNG NHƯ 3 BƯỚC ÔN THI VẬY',
        visual: '🔥🌡️🧪',
        bg: 'linear-gradient(135deg, #3a1919 0%, #1e293b 100%)',
        quote: 'Khuếch đại kiến thức theo cấp số nhân 2ⁿ nào cả nhóm ơi!'
      },
      {
        top: 'RIBOSOME CÓ 3 VỊ TRÍ: E – P – A',
        bottom: 'CÒN PHÒNG LIVE CÓ 10 ĐỒNG ĐỘI GÁNH NHAU',
        visual: '🤝🧬💪',
        bg: 'linear-gradient(135deg, #192a3e 0%, #241b35 100%)',
        quote: 'Học nhóm không bao giờ cô đơn — bấm tiếp để chinh phục câu sau!'
      }
    ],

    init() {
      const modal = document.getElementById('liveMemeModal');
      const closeBtn = document.getElementById('closeLiveMemeBtn');
      const contBtn = document.getElementById('continueAfterMemeBtn');
      const reacts = document.getElementById('memeQuickReacts');

      const close = () => this.hide();
      if (closeBtn) closeBtn.addEventListener('click', close);
      if (contBtn) contBtn.addEventListener('click', close);
      if (modal) {
        modal.addEventListener('click', (e) => {
          if (e.target === modal) close();
        });
      }
      if (reacts) {
        reacts.addEventListener('click', (e) => {
          const btn = e.target.closest('button[data-e]');
          if (!btn) return;
          const emoji = btn.dataset.e;
          LiveRoom.spawnFloatingReaction(emoji, State.userName || 'Bạn');
          if (State.liveMode) {
            LiveRoom.send({ type: 'chat_reaction', emoji });
          }
        });
      }
    },

    reset() {
      this.shownMilestones.clear();
      if (this.pendingTimer) {
        clearTimeout(this.pendingTimer);
        this.pendingTimer = null;
      }
      this.hide();
    },

    hide() {
      const modal = document.getElementById('liveMemeModal');
      if (modal) modal.classList.add('hidden');
    },

    checkAndShow() {
      if (!State.liveMode) return;
      const answeredCount = Object.keys(State.userAnswers || {}).length;
      if (answeredCount <= 0 || answeredCount % 5 !== 0) return;
      if (this.shownMilestones.has(answeredCount)) return;
      this.shownMilestones.add(answeredCount);

      if (this.pendingTimer) clearTimeout(this.pendingTimer);
      // Chờ 900ms để người chơi thấy đáp án câu thứ 5 rồi mới bật meme giải trí
      this.pendingTimer = setTimeout(() => {
        if (!State.liveMode) return;
        this.showForMilestone(answeredCount);
      }, 900);
    },

    showForMilestone(milestone) {
      // Hash theo mã phòng + mốc câu để cả phòng cùng xem đúng 1 meme cười chung!
      const seedStr = `${State.roomId || 'LIVE'}_${milestone}`;
      let h = 0;
      for (let i = 0; i < seedStr.length; i++) {
        h = (h * 31 + seedStr.charCodeAt(i)) >>> 0;
      }
      const meme = this.memes[h % this.memes.length];

      const badge = document.getElementById('memeMilestoneBadge');
      const poster = document.getElementById('memePoster');
      const topEl = document.getElementById('memeTopText');
      const visEl = document.getElementById('memeVisual');
      const botEl = document.getElementById('memeBottomText');
      const quoteEl = document.getElementById('memeBoostQuote');
      const modal = document.getElementById('liveMemeModal');

      if (badge) badge.textContent = `🎉 Hoàn thành ${milestone} câu! Giải trí chút lấy năng lượng`;
      if (topEl) topEl.textContent = meme.top;
      if (botEl) botEl.textContent = meme.bottom;
      if (quoteEl) quoteEl.textContent = meme.quote;

      if (poster) {
        if (meme.photo) {
          poster.classList.add('has-photo');
          poster.style.backgroundImage = `url('${meme.photo}')`;
          if (visEl) visEl.textContent = '';
        } else {
          poster.classList.remove('has-photo');
          poster.style.backgroundImage = meme.bg || 'linear-gradient(135deg, #1b1f2a 0%, #27233a 100%)';
          if (visEl) visEl.textContent = meme.visual || '🧬😂🔥';
        }
      }

      Sound.streak();
      if (modal) modal.classList.remove('hidden');
    }
  };

  // --- Main Controller ---
  const App = {
    init() {
      ensureAllCoursesMockExams();
      this.applyTheme(State.theme);
      Sound.updateIcons();
      Sidebar.init();
      Sidebar.renderSubjectList();
      FloatingChat.init();
      LiveLobby.init();
      VoiceChat.init();
      AdminPanel.init();
      FocusWakeup.init();
      LiveMeme.init();
      this.bindEvents();
      LiveRoom.init();
      Router.init();
    },

    applyTheme(theme) {
      State.theme = theme;
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('sh_theme', theme);
      const icon = document.querySelector('#themeBtn .material-symbols-rounded');
      if (icon) {
        icon.textContent = theme === 'dark' ? 'light_mode' : 'dark_mode';
      }
    },

    toggleTheme() {
      const next = State.theme === 'dark' ? 'light' : 'dark';
      this.applyTheme(next);
    },

    renderBreadcrumb(elId, crumbs) {
      const el = document.getElementById(elId);
      if (!el) return;
      el.innerHTML = crumbs.map((c, idx) => {
        const isLast = idx === crumbs.length - 1;
        const sep = idx > 0 ? '<span class="bc-sep">/</span>' : '';
        if (isLast || !c.path) {
          return `${sep}<span class="bc-current">${c.label}</span>`;
        }
        return `${sep}<a class="bc-link" href="#${c.path}">${c.label}</a>`;
      }).join('');
    },

    switchView(viewName) {
      State.currentView = viewName;
      document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
      const target = document.getElementById(viewName + 'View');
      if (target) target.classList.add('active');

      const navHome = document.getElementById('navHomeBtn');
      const navLive = document.getElementById('navLiveLobbyBtn');
      if (navHome) navHome.classList.toggle('active', viewName === 'home' || viewName.startsWith('course'));
      if (navLive) navLive.classList.toggle('active', viewName === 'liveLobby');

      if (viewName === 'home') {
        this.renderHome();
      } else if (viewName === 'courseOverview') {
        this.renderCourseOverview();
      } else if (viewName === 'courseStudy') {
        this.renderCourseStudy();
      } else if (viewName === 'courseExams') {
        this.renderCourseExams();
      } else if (viewName === 'liveLobby') {
        LiveLobby.fetchActiveRooms();
      } else if (viewName === 'quiz') {
        this.renderQuizBreadcrumb();
      } else if (viewName === 'result') {
        this.renderResultBreadcrumb();
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    getCurrentCourse() {
      if (!State.currentSubjectId) return null;
      const courses = window.COURSES_DATA || window.SUBJECTS_DATA || [];
      return courses.find(c => c.id === State.currentSubjectId) || null;
    },

    // --- CẤP 1: TRANG CHỦ (HOME — NỘI BỘ AURA BÁ KHÍ) ---
    renderHome() {
      Sidebar.renderSubjectList();
      const grid = document.getElementById('homeCoursesGrid');
      const topbarBrandSub = document.getElementById('topbarBrandSub');
      if (topbarBrandSub) topbarBrandSub.textContent = 'Ôn thi tốc độ · Phòng học Live';

      const courses = window.COURSES_DATA || window.SUBJECTS_DATA || [];

      // Cập nhật bảng chỉ số động lực học tập trên Trang chủ
      const allStudy = this.getAllStudyProgress();
      const allExams = this.getAllExamHistory();
      let totalDoneQ = 0;
      let totalExamAttempts = 0;
      let scoreSum = 0;

      courses.forEach(c => {
        const st = allStudy[c.id];
        if (st && st.answers) totalDoneQ += Object.keys(st.answers).length;
        const ex = allExams[c.id];
        if (Array.isArray(ex)) {
          totalExamAttempts += ex.length;
          ex.forEach(h => { scoreSum += parseFloat(h.scale10 || 0); });
        }
      });

      const doneQEl = document.getElementById('hmDoneQ');
      const doneExEl = document.getElementById('hmDoneExams');
      const avgEl = document.getElementById('hmAvgScore');
      const goalLbl = document.getElementById('hmGoalLabel');
      const goalPctEl = document.getElementById('hmGoalPct');
      const goalFill = document.getElementById('hmGoalFill');

      if (doneQEl) doneQEl.textContent = totalDoneQ;
      if (doneExEl) doneExEl.textContent = totalExamAttempts;
      if (avgEl) avgEl.textContent = totalExamAttempts > 0 ? (scoreSum / totalExamAttempts).toFixed(1) : '—';

      const goalTarget = 30;
      const goalProgress = Math.min(goalTarget, totalDoneQ % goalTarget === 0 && totalDoneQ > 0 ? goalTarget : totalDoneQ % goalTarget);
      const goalPct = totalDoneQ === 0 ? 0 : Math.round((goalProgress / goalTarget) * 100);
      if (goalLbl) {
        goalLbl.textContent = totalDoneQ >= goalTarget
          ? `🏆 Đã đạt mốc ${totalDoneQ} câu ôn tập! Tiếp tục bứt phá!`
          : `🎯 Mục tiêu chặng này: ${totalDoneQ} / ${goalTarget} câu`;
      }
      if (goalPctEl) goalPctEl.textContent = `${goalPct}%`;
      if (goalFill) goalFill.style.width = `${goalPct}%`;

      if (!grid) return;

      let html = '';
      courses.forEach(c => {
        const totalQ = c.chapters.reduce((sum, ch) => sum + ch.questions.length, 0);
        const examCount = (c.mockExams || []).length;
        const st = allStudy[c.id];
        const doneQ = st && st.answers ? Object.keys(st.answers).length : 0;
        const donePct = totalQ > 0 ? Math.min(100, Math.round((doneQ / totalQ) * 100)) : 0;
        const accentColor = c.color || 'var(--primary)';

        html += `
          <div class="subject-card aura-course-card" data-subject-id="${c.id}" style="--card-accent:${accentColor}">
            <div class="subject-card-head">
              <div class="subject-icon-box" style="color:${accentColor}">
                <span class="material-symbols-rounded">${c.icon || 'school'}</span>
              </div>
              <span class="subject-badge">${doneQ > 0 ? `Tiếp tục (${donePct}%) →` : 'Vào học →'}</span>
            </div>
            <div class="subject-card-name">${c.title}</div>
            <div class="subject-card-desc">${c.description || ''}</div>
            <div class="course-card-progress">
              <div class="ccp-head">
                <span>Tiến độ ôn tập</span>
                <b>${doneQ}/${totalQ} câu</b>
              </div>
              <div class="ccp-track"><div class="ccp-fill" style="width:${donePct}%; background:${accentColor}"></div></div>
            </div>
            <div class="subject-card-meta">
              <div class="subject-card-stats">
                <span class="material-symbols-rounded" style="font-size:16px;">library_books</span>
                <span>${c.chapters.length} chương</span>
              </div>
              <div class="subject-card-stats">
                <span class="material-symbols-rounded" style="font-size:16px;">quiz</span>
                <span>${totalQ} câu</span>
              </div>
              <div class="subject-card-stats">
                <span class="material-symbols-rounded" style="font-size:16px;">assignment_turned_in</span>
                <span>${examCount} đề thi</span>
              </div>
            </div>
          </div>
        `;
      });

      html += `
        <div class="subject-card add-card" id="openAddSubjectBtn" title="Xem hướng dẫn thêm môn học mới">
          <span class="material-symbols-rounded">add_circle</span>
          <b>+ Thêm môn học khác</b>
          <span>Tạo thêm đề thi môn mới dễ dàng</span>
        </div>
      `;
      grid.innerHTML = html;
    },

    // --- CẤP 2: TRANG TỔNG QUAN MÔN HỌC ---
    renderCourseOverview() {
      const course = this.getCurrentCourse();
      if (!course) {
        Router.navigate('/', true);
        return;
      }

      const totalQ = course.chapters.reduce((s, ch) => s + ch.questions.length, 0);
      const examCount = (course.mockExams || []).length;
      const qPerExam = examCount > 0 ? course.mockExams[0].questionCount : 0;

      this.renderBreadcrumb('overviewBreadcrumb', [
        { label: 'Trang chủ', path: '/' },
        { label: course.title }
      ]);

      const topbarBrandSub = document.getElementById('topbarBrandSub');
      if (topbarBrandSub) topbarBrandSub.textContent = course.title;

      const iconBox = document.getElementById('overviewCourseIcon');
      if (iconBox) {
        iconBox.style.color = course.color || 'var(--primary)';
        iconBox.innerHTML = `<span class="material-symbols-rounded">${course.icon || 'school'}</span>`;
      }
      const chipText = document.getElementById('overviewCourseChipText');
      if (chipText) chipText.textContent = `${totalQ} câu trắc nghiệm · ${course.chapters.length} chương · ${examCount} đề thi thử`;

      const titleEl = document.getElementById('overviewCourseTitle');
      if (titleEl) titleEl.textContent = course.title;

      const descEl = document.getElementById('overviewCourseDesc');
      if (descEl) descEl.textContent = course.description || '';

      const studyDescEl = document.getElementById('overviewStudyDesc');
      if (studyDescEl) {
        const savedStudy = this.getSavedStudyProgress(course.id);
        const doneCount = savedStudy ? Object.keys(savedStudy.answers || {}).length : 0;
        const progressNote = doneCount > 0 ? ` (Đang ôn dở: ${doneCount}/${totalQ} câu — bấm để làm tiếp)` : '';
        studyDescEl.textContent = `Toàn bộ ${totalQ} câu hỏi${course.chapters.length > 1 ? ` (${course.chapters.length} chương)` : ''}, phân trang gọn gàng. Chọn đáp án xem kết quả đúng/sai và giải thích ngay.${progressNote}`;
      }

      const examsDescEl = document.getElementById('overviewExamsDesc');
      if (examsDescEl) {
        const history = this.getExamHistory(course.id);
        const uniqueDone = new Set(history.map(h => h.examId)).size;
        const avg10 = history.length > 0
          ? (history.reduce((s, h) => s + parseFloat(h.scale10 || 0), 0) / history.length).toFixed(1)
          : null;
        const examNote = history.length > 0 ? ` (Đã làm ${uniqueDone}/${examCount} đề · TB: ${avg10}/10)` : '';
        examsDescEl.textContent = `${examCount} đề thi thử tạo sẵn (${qPerExam} câu/đề), xáo trộn ngẫu nhiên câu hỏi và đáp án A/B/C/D.${examNote}`;
      }

      this.checkResumeState();
    },

    // --- Persistent Study Progress Helpers (Lưu số câu làm dang dở & làm tiếp) ---
    getAllStudyProgress() {
      try {
        return JSON.parse(localStorage.getItem(STUDY_PROGRESS_KEY) || '{}') || {};
      } catch (e) {
        return {};
      }
    },

    getSavedStudyProgress(courseId) {
      const all = this.getAllStudyProgress();
      return all[courseId] || null;
    },

    loadStudyProgress(courseId) {
      const saved = this.getSavedStudyProgress(courseId);
      if (!saved) return;
      if (saved.answers && typeof saved.answers === 'object') {
        Object.entries(saved.answers).forEach(([uid, val]) => {
          State.studyBankAnswers[`${courseId}_${uid}`] = val;
        });
      }
      if (saved.lastFilter) State.studyBankFilter = saved.lastFilter;
      if (saved.lastPage && saved.lastPage >= 1) State.studyBankPage = saved.lastPage;
      if (saved.lastPageSize) State.studyBankPageSize = saved.lastPageSize;
    },

    saveStudyProgress(courseId) {
      if (!courseId) return;
      const all = this.getAllStudyProgress();
      const prefix = `${courseId}_`;
      const answers = {};
      Object.entries(State.studyBankAnswers).forEach(([k, v]) => {
        if (k.startsWith(prefix)) {
          answers[k.slice(prefix.length)] = v;
        }
      });
      all[courseId] = {
        answers,
        lastFilter: State.studyBankFilter || 'all',
        lastPage: State.studyBankPage || 1,
        lastPageSize: State.studyBankPageSize || 15,
        updatedAt: Date.now()
      };
      try {
        localStorage.setItem(STUDY_PROGRESS_KEY, JSON.stringify(all));
      } catch (e) {}
    },

    clearStudyProgress(courseId) {
      const all = this.getAllStudyProgress();
      delete all[courseId];
      try {
        localStorage.setItem(STUDY_PROGRESS_KEY, JSON.stringify(all));
      } catch (e) {}
    },

    updateStudyResumeBanner(course) {
      const banner = document.getElementById('studyResumeBanner');
      if (!banner || !course) return;

      const totalQ = course.chapters.reduce((s, c) => s + c.questions.length, 0);
      let done = 0, good = 0, bad = 0;
      course.chapters.forEach((ch, chIdx) => {
        ch.questions.forEach((q, qIdx) => {
          const uid = q._uid !== undefined ? q._uid : (q.n !== undefined ? q.n : chIdx * 1000 + qIdx + 1);
          const a = State.studyBankAnswers[`${course.id}_${uid}`];
          if (a) {
            done++;
            if (a.isCorrect) good++;
            else bad++;
          }
        });
      });

      if (done === 0) {
        banner.classList.add('hidden');
        return;
      }

      banner.classList.remove('hidden');
      const remaining = Math.max(0, totalQ - done);
      const pct = totalQ > 0 ? Math.round((done / totalQ) * 100) : 0;

      const titleEl = document.getElementById('studyResumeTitle');
      const subEl = document.getElementById('studyResumeSub');
      const fillEl = document.getElementById('studyResumeFill');
      const btnEl = document.getElementById('studyContinueBtn');

      if (titleEl) titleEl.textContent = `Đã lưu tiến độ ôn tập: ${done} / ${totalQ} câu (${pct}%)`;
      if (subEl) subEl.textContent = `Đúng: ${good} · Sai: ${bad} · Còn lại: ${remaining} câu chưa làm`;
      if (fillEl) fillEl.style.width = `${pct}%`;
      if (btnEl) {
        btnEl.style.display = remaining === 0 ? 'none' : '';
      }
    },

    continueStudyFromNextUnanswered() {
      const course = this.getCurrentCourse();
      if (!course) return;

      // Clear search to find unanswered reliably
      if (State.studyBankSearch) {
        State.studyBankSearch = '';
        const searchInput = document.getElementById('studySearchInput');
        if (searchInput) searchInput.value = '';
      }

      const collect = (filterId) => {
        const arr = [];
        course.chapters.forEach((ch, chIdx) => {
          if (filterId !== 'all' && ch.id !== filterId) return;
          ch.questions.forEach((q, qIdx) => {
            const uid = q._uid !== undefined ? q._uid : (q.n !== undefined ? q.n : chIdx * 1000 + qIdx + 1);
            arr.push({ ...q, _uid: uid });
          });
        });
        return arr;
      };

      let list = collect(State.studyBankFilter);
      let idx = list.findIndex(q => !State.studyBankAnswers[`${course.id}_${q._uid}`]);

      if (idx === -1 && State.studyBankFilter !== 'all') {
        State.studyBankFilter = 'all';
        list = collect('all');
        idx = list.findIndex(q => !State.studyBankAnswers[`${course.id}_${q._uid}`]);
      }

      if (idx === -1) {
        showToast('Bạn đã hoàn thành toàn bộ câu hỏi của môn này!');
        return;
      }

      const targetQ = list[idx];
      const pageSize = State.studyBankPageSize || 15;
      State.studyBankPage = Math.floor(idx / pageSize) + 1;
      this.saveStudyProgress(course.id);
      this.renderStudyBank(course);

      setTimeout(() => {
        const card = document.querySelector(`#studyBankList .sb-card[data-card-uid="${targetQ._uid}"]`);
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          card.classList.add('sb-highlight');
          setTimeout(() => card.classList.remove('sb-highlight'), 2200);
        }
      }, 60);
    },

    // --- Persistent Exam History & Summary Helpers (Lưu kết quả tổng kết thi thử) ---
    getAllExamHistory() {
      try {
        return JSON.parse(localStorage.getItem(EXAM_HISTORY_KEY) || '{}') || {};
      } catch (e) {
        return {};
      }
    },

    getExamHistory(courseId) {
      const all = this.getAllExamHistory();
      return Array.isArray(all[courseId]) ? all[courseId] : [];
    },

    saveExamAttempt(course, record) {
      if (!course) return;
      const all = this.getAllExamHistory();
      if (!Array.isArray(all[course.id])) all[course.id] = [];
      all[course.id].unshift(record);
      if (all[course.id].length > 50) all[course.id] = all[course.id].slice(0, 50);
      try {
        localStorage.setItem(EXAM_HISTORY_KEY, JSON.stringify(all));
      } catch (e) {}
    },

    clearExamHistory(courseId) {
      const all = this.getAllExamHistory();
      delete all[courseId];
      try {
        localStorage.setItem(EXAM_HISTORY_KEY, JSON.stringify(all));
      } catch (e) {}
    },

    renderExamSummary(course) {
      const wrap = document.getElementById('examSummaryWrap');
      const kpisEl = document.getElementById('examSummaryKpis');
      const listEl = document.getElementById('examHistoryList');
      if (!wrap || !kpisEl || !listEl || !course) return;

      const history = this.getExamHistory(course.id);
      if (history.length === 0) {
        wrap.classList.add('hidden');
        return;
      }

      wrap.classList.remove('hidden');
      const totalExams = (course.mockExams || []).length;
      const uniqueExamsDone = new Set(history.map(h => h.examId)).size;
      const avg10 = (history.reduce((s, h) => s + parseFloat(h.scale10 || 0), 0) / history.length).toFixed(1);
      const best10 = Math.max(...history.map(h => parseFloat(h.scale10 || 0))).toFixed(1);

      kpisEl.innerHTML = `
        <div class="exam-kpi-box"><b>${uniqueExamsDone}/${totalExams}</b><span>Đề đã làm</span></div>
        <div class="exam-kpi-box"><b>${avg10} / 10</b><span>Điểm trung bình</span></div>
        <div class="exam-kpi-box"><b>${best10} / 10</b><span>Điểm cao nhất</span></div>
        <div class="exam-kpi-box"><b>${history.length}</b><span>Lượt đã nộp</span></div>
      `;

      listEl.innerHTML = history.slice(0, 15).map(item => {
        const dt = new Date(item.timestamp);
        const timeStr = `${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')} · ${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}`;
        const isLow = parseFloat(item.scale10) < 5;
        const modeTag = item.revealMode === 'instant' ? 'Sau mỗi câu' : 'Sau khi nộp';
        return `
          <div class="exam-history-row">
            <div class="exam-history-main">
              <strong>${item.examTitle}</strong>
              <span class="exam-history-score ${isLow ? 'low' : ''}">${item.scale10}/10 (${item.score}/${item.total})</span>
              <span class="exam-history-time">${modeTag} · ${timeStr}</span>
            </div>
            <button class="btn outline sm view-past-exam-btn" data-attempt-id="${item.id}">
              <span class="material-symbols-rounded" style="font-size:16px;">visibility</span> Xem lại
            </button>
          </div>
        `;
      }).join('');
    },

    viewPastExamResult(attemptId) {
      const course = this.getCurrentCourse();
      if (!course) return;
      const history = this.getExamHistory(course.id);
      const attempt = history.find(h => h.id === attemptId);
      if (!attempt) return;

      const exam = (course.mockExams || []).find(e => e.id === attempt.examId);
      if (!exam) return;

      // Reconstruct exam questions from pre-shuffled mockExam definition
      const qMap = new Map();
      course.chapters.forEach(ch => {
        ch.questions.forEach(q => {
          const uid = q._uid !== undefined ? q._uid : q.n;
          qMap.set(uid, { ...q, _chTitle: ch.short || ch.title });
        });
      });

      const prepared = exam.items.map(item => {
        const rawQ = qMap.get(item.n);
        const options = item.p.map(origIdx => ({
          text: rawQ.o[origIdx],
          isCorrect: origIdx === rawQ.a,
          origIdx
        }));
        return {
          origNumber: rawQ.n,
          chapter: rawQ._chTitle,
          text: rawQ.q,
          options,
          correctOptionIdx: options.findIndex(o => o.isCorrect),
          exp: rawQ.exp || ''
        };
      });

      State.examMode = true;
      State.examRevealMode = attempt.revealMode || 'end';
      State.activeMockExamId = exam.id;
      State.activeChapterId = exam.id;
      State.chapterTitle = `${course.title} — ${exam.title}`;
      State.questions = prepared;
      State.userAnswers = attempt.userAnswers || {};

      document.getElementById('resPercent').textContent = attempt.pct + '%';
      document.getElementById('resGood').textContent = attempt.score;
      document.getElementById('resBad').textContent = attempt.wrong;
      document.getElementById('resSkip').textContent = attempt.skip;
      document.getElementById('resTitle').textContent = `${attempt.examTitle} — ${attempt.scale10} / 10`;
      document.getElementById('resSub').textContent = `Kết quả đã lưu: đúng ${attempt.score}/${attempt.total} câu (${attempt.pct}%). Xem lại đáp án và giải thích chi tiết bên dưới.`;

      const circumference = 326.7;
      const offset = circumference - (attempt.pct / 100) * circumference;
      const ringFg = document.getElementById('ringFg');
      if (ringFg) ringFg.style.strokeDashoffset = offset;

      State.reviewFilter = 'all';
      const rf = document.getElementById('reviewFilter');
      if (rf) {
        rf.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.f === 'all'));
      }

      this.renderReviewList();
      this.switchView('result');
    },

    // --- CẤP 3: TRANG ÔN TẬP TỔNG HỢP (LỌC CHƯƠNG + PHÂN TRANG) ---
    renderCourseStudy() {
      const course = this.getCurrentCourse();
      if (!course) {
        Router.navigate('/', true);
        return;
      }

      this.loadStudyProgress(course.id);

      this.renderBreadcrumb('studyBreadcrumb', [
        { label: 'Trang chủ', path: '/' },
        { label: course.title, path: `/course/${course.id}` },
        { label: 'Ôn tập tổng hợp' }
      ]);

      const titleEl = document.getElementById('studyPageTitle');
      if (titleEl) titleEl.textContent = `Ôn tập tổng hợp — ${course.title}`;

      const searchInput = document.getElementById('studySearchInput');
      if (searchInput && searchInput.value !== State.studyBankSearch) {
        searchInput.value = State.studyBankSearch;
      }
      const pageSizeSel = document.getElementById('studyPageSizeSelect');
      if (pageSizeSel) pageSizeSel.value = String(State.studyBankPageSize);

      this.renderStudyBank(course);
    },

    renderStudyBank(course) {
      if (!course) return;
      const pillsEl = document.getElementById('studyFilterPills');
      const listEl = document.getElementById('studyBankList');
      if (!pillsEl || !listEl) return;

      const totalQ = course.chapters.reduce((s, c) => s + c.questions.length, 0);

      // 1. Render chapter filter pills (ẩn nếu môn chỉ có 1 chương)
      if (course.chapters.length > 1) {
        pillsEl.classList.remove('hidden');
        let pillsHtml = `<button class="study-filter-pill ${State.studyBankFilter === 'all' ? 'active' : ''}" data-ch="all">Tất cả (${totalQ})</button>`;
        course.chapters.forEach(ch => {
          const isActive = State.studyBankFilter === ch.id;
          pillsHtml += `<button class="study-filter-pill ${isActive ? 'active' : ''}" data-ch="${ch.id}">${ch.short || ch.title} (${ch.questions.length})</button>`;
        });
        pillsEl.innerHTML = pillsHtml;
      } else {
        pillsEl.classList.add('hidden');
        pillsEl.innerHTML = '';
      }

      // 2. Collect filtered questions
      const keyword = (State.studyBankSearch || '').trim().toLowerCase();
      const filtered = [];
      course.chapters.forEach((ch, chIdx) => {
        if (State.studyBankFilter !== 'all' && ch.id !== State.studyBankFilter) return;
        ch.questions.forEach((q, qIdx) => {
          const uid = q._uid !== undefined ? q._uid : (q.n !== undefined ? q.n : chIdx * 1000 + qIdx + 1);
          if (keyword) {
            const hay = `câu ${q.n} ${q.q} ${q.o.join(' ')} ${q.exp || ''}`.toLowerCase();
            if (!hay.includes(keyword)) return;
          }
          filtered.push({ ...q, _uid: uid, _chShort: ch.short || ch.title, _chTitle: ch.title });
        });
      });

      // 3. Stats
      let goodCount = 0;
      let badCount = 0;
      filtered.forEach(q => {
        const ans = State.studyBankAnswers[`${course.id}_${q._uid}`];
        if (ans) {
          if (ans.isCorrect) goodCount++;
          else badCount++;
        }
      });
      const showEl = document.getElementById('sbShowingCount');
      const goodEl = document.getElementById('sbGoodCount');
      const badEl = document.getElementById('sbBadCount');
      if (showEl) showEl.textContent = filtered.length;
      if (goodEl) goodEl.textContent = goodCount;
      if (badEl) badEl.textContent = badCount;
      this.updateStudyResumeBanner(course);

      // 4. Pagination calculation
      const pageSize = State.studyBankPageSize || 15;
      const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
      if (State.studyBankPage > totalPages) State.studyBankPage = totalPages;
      if (State.studyBankPage < 1) State.studyBankPage = 1;

      const startIdx = (State.studyBankPage - 1) * pageSize;
      const endIdx = Math.min(filtered.length, startIdx + pageSize);
      const pageItems = filtered.slice(startIdx, endIdx);

      this.renderPagination('studyPaginationTop', State.studyBankPage, totalPages, startIdx + 1, endIdx, filtered.length);
      this.renderPagination('studyPaginationBottom', State.studyBankPage, totalPages, startIdx + 1, endIdx, filtered.length);

      // 5. Render current page cards
      if (pageItems.length === 0) {
        listEl.innerHTML = `<div class="rv-empty">Không tìm thấy câu hỏi nào khớp với bộ lọc hiện tại.</div>`;
        return;
      }

      const letters = ['A', 'B', 'C', 'D'];
      const chunks = pageItems.map((q, idxOnPage) => {
        const key = `${course.id}_${q._uid}`;
        const ans = State.studyBankAnswers[key];
        const displayNum = q.n || (startIdx + idxOnPage + 1);
        const optsHtml = q.o.map((optText, idx) => {
          let cls = 'sb-opt';
          let disabledAttr = '';
          if (ans) {
            disabledAttr = 'disabled';
            if (idx === q.a) cls += ' correct';
            else if (idx === ans.selectedIdx) cls += ' wrong';
          }
          return `
            <button class="${cls}" data-uid="${q._uid}" data-opt="${idx}" ${disabledAttr}>
              <span class="sb-opt-letter">${letters[idx]}</span>
              <span>${optText}</span>
            </button>
          `;
        }).join('');

        let expHtml = '';
        if (ans) {
          const isOk = ans.isCorrect;
          expHtml = `
            <div class="sb-exp ${isOk ? 'good' : 'bad'}">
              <div class="sb-exp-title">
                <span class="material-symbols-rounded" style="font-size:18px;">${isOk ? 'check_circle' : 'cancel'}</span>
                <span>${isOk ? 'Chính xác!' : `Chưa chính xác — Đáp án đúng là ${letters[q.a]}`}</span>
              </div>
              ${q.exp ? `<div><b>Giải thích:</b> ${q.exp}</div>` : ''}
            </div>
          `;
        }

        return `
          <div class="sb-card" data-card-uid="${q._uid}">
            <div class="sb-card-head">
              <span class="sb-q-num">Câu ${displayNum}</span>
              <span class="sb-ch-tag">${q._chShort}</span>
            </div>
            <div class="sb-q-text">${q.q}</div>
            <div class="sb-options">${optsHtml}</div>
            ${expHtml}
          </div>
        `;
      });

      listEl.innerHTML = chunks.join('');
    },

    renderPagination(containerId, currentPage, totalPages, fromItem, toItem, totalItems) {
      const el = document.getElementById(containerId);
      if (!el) return;
      if (totalItems === 0 || totalPages <= 1) {
        el.innerHTML = totalItems > 0
          ? `<span class="pg-info">Hiển thị ${fromItem}–${toItem} / ${totalItems} câu</span>`
          : '';
        return;
      }

      // Build compact page number list (with ellipsis)
      const pages = [];
      for (let p = 1; p <= totalPages; p++) {
        if (p === 1 || p === totalPages || (p >= currentPage - 1 && p <= currentPage + 1)) {
          pages.push(p);
        } else if (pages[pages.length - 1] !== '...') {
          pages.push('...');
        }
      }

      const btnsHtml = pages.map(p => {
        if (p === '...') return `<span class="pg-ellipsis">…</span>`;
        return `<button class="pg-btn ${p === currentPage ? 'active' : ''}" data-page="${p}">${p}</button>`;
      }).join('');

      el.innerHTML = `
        <span class="pg-info">Câu ${fromItem}–${toItem} / ${totalItems} · Trang ${currentPage}/${totalPages}</span>
        <div class="pg-controls">
          <button class="pg-btn" data-page="${currentPage - 1}" ${currentPage <= 1 ? 'disabled' : ''}>
            <span class="material-symbols-rounded">chevron_left</span>
          </button>
          ${btnsHtml}
          <button class="pg-btn" data-page="${currentPage + 1}" ${currentPage >= totalPages ? 'disabled' : ''}>
            <span class="material-symbols-rounded">chevron_right</span>
          </button>
        </div>
      `;
    },

    handleStudyBankSelect(uid, optIdx) {
      const course = this.getCurrentCourse();
      if (!course) return;
      const key = `${course.id}_${uid}`;
      if (State.studyBankAnswers[key]) return;

      let foundQ = null;
      for (const ch of course.chapters) {
        const q = ch.questions.find(item => (item._uid !== undefined ? item._uid : item.n) === uid);
        if (q) { foundQ = q; break; }
      }
      if (!foundQ) return;

      const isCorrect = (optIdx === foundQ.a);
      State.studyBankAnswers[key] = { selectedIdx: optIdx, isCorrect };
      this.saveStudyProgress(course.id);
      this.updateStudyResumeBanner(course);
      if (isCorrect) Sound.correct();
      else Sound.wrong();
      FocusWakeup.onAnswerResult(isCorrect);

      // Update only the clicked card in-place for zero scroll jump
      const card = document.querySelector(`#studyBankList .sb-card[data-card-uid="${uid}"]`);
      if (card) {
        const letters = ['A', 'B', 'C', 'D'];
        card.querySelectorAll('.sb-opt').forEach((btn, idx) => {
          btn.disabled = true;
          if (idx === foundQ.a) btn.classList.add('correct');
          else if (idx === optIdx) btn.classList.add('wrong');
        });
        const expDiv = document.createElement('div');
        expDiv.className = `sb-exp ${isCorrect ? 'good' : 'bad'}`;
        expDiv.innerHTML = `
          <div class="sb-exp-title">
            <span class="material-symbols-rounded" style="font-size:18px;">${isCorrect ? 'check_circle' : 'cancel'}</span>
            <span>${isCorrect ? 'Chính xác!' : `Chưa chính xác — Đáp án đúng là ${letters[foundQ.a]}`}</span>
          </div>
          ${foundQ.exp ? `<div><b>Giải thích:</b> ${foundQ.exp}</div>` : ''}
        `;
        card.appendChild(expDiv);
      }

      // Refresh counters
      let g = 0, b = 0;
      const keyword = (State.studyBankSearch || '').trim().toLowerCase();
      course.chapters.forEach(ch => {
        if (State.studyBankFilter !== 'all' && ch.id !== State.studyBankFilter) return;
        ch.questions.forEach(q => {
          if (keyword) {
            const hay = `câu ${q.n} ${q.q} ${q.o.join(' ')} ${q.exp || ''}`.toLowerCase();
            if (!hay.includes(keyword)) return;
          }
          const qUid = q._uid !== undefined ? q._uid : q.n;
          const a = State.studyBankAnswers[`${course.id}_${qUid}`];
          if (a) { if (a.isCorrect) g++; else b++; }
        });
      });
      const goodEl = document.getElementById('sbGoodCount');
      const badEl = document.getElementById('sbBadCount');
      if (goodEl) goodEl.textContent = g;
      if (badEl) badEl.textContent = b;
    },

    // --- CẤP 4A: TRANG DANH SÁCH ĐỀ THI THỬ ---
    renderCourseExams() {
      const course = this.getCurrentCourse();
      if (!course) {
        Router.navigate('/', true);
        return;
      }

      this.renderBreadcrumb('examsBreadcrumb', [
        { label: 'Trang chủ', path: '/' },
        { label: course.title, path: `/course/${course.id}` },
        { label: 'Đề thi thử' }
      ]);

      const titleEl = document.getElementById('examsPageTitle');
      const subEl = document.getElementById('examsPageSub');
      const exams = course.mockExams || [];
      const qCount = exams[0] ? exams[0].questionCount : 0;

      if (titleEl) titleEl.textContent = `Đề thi thử — ${course.title}`;
      if (subEl) {
        subEl.textContent = `${exams.length} đề thi thử (${qCount} câu/đề), đã xáo trộn ngẫu nhiên câu hỏi và thứ tự đáp án A/B/C/D. Đáp án & giải thích chi tiết sẽ hiển thị sau khi nộp bài.`;
      }

      this.renderExamSummary(course);
      this.renderMockExamGrid(course);
    },

    renderMockExamGrid(course) {
      const grid = document.getElementById('mockExamGrid');
      if (!grid || !course.mockExams) return;

      const chCount = course.chapters.length;
      const html = course.mockExams.map(exam => {
        const scoreKey = `${course.id}_${exam.id}`;
        const best = State.highScores[scoreKey];
        const bestScale10 = best ? ((best.score / best.total) * 10).toFixed(1) : null;
        return `
          <button class="mock-exam-card" data-exam-id="${exam.id}">
            <div>
              <div class="mock-card-top">
                <span class="mock-num-badge">ĐỀ ${String(exam.num).padStart(2, '0')}</span>
                ${best ? `<span class="mock-score-badge">${best.score}/${best.total} (${bestScale10}đ)</span>` : ''}
              </div>
              <div class="mock-card-title" style="margin-top:10px;">${exam.title}</div>
              <div class="mock-card-meta">${exam.questionCount} câu · ${chCount} chương · Xáo trộn A/B/C/D</div>
            </div>
            <div class="mock-card-cta">
              <span class="material-symbols-rounded" style="font-size:18px;">play_circle</span>
              <span>${best ? 'Thi lại đề này' : 'Bắt đầu làm đề'}</span>
            </div>
          </button>
        `;
      }).join('');

      grid.innerHTML = html;
    },

    renderQuizBreadcrumb() {
      const course = this.getCurrentCourse();
      if (!course) return;
      if (State.examMode && State.activeMockExamId) {
        const exam = (course.mockExams || []).find(e => e.id === State.activeMockExamId);
        this.renderBreadcrumb('quizBreadcrumb', [
          { label: 'Trang chủ', path: '/' },
          { label: course.title, path: `/course/${course.id}` },
          { label: 'Đề thi thử', path: `/course/${course.id}/exams` },
          { label: exam ? exam.title : 'Làm bài thi' }
        ]);
      } else {
        this.renderBreadcrumb('quizBreadcrumb', [
          { label: 'Trang chủ', path: '/' },
          { label: course.title, path: `/course/${course.id}` },
          { label: 'Ôn tập tổng hợp', path: `/course/${course.id}/study` },
          { label: 'Luyện tập từng câu' }
        ]);
      }
    },

    renderResultBreadcrumb() {
      const course = this.getCurrentCourse();
      if (!course) return;
      if (State.examMode) {
        this.renderBreadcrumb('resultBreadcrumb', [
          { label: 'Trang chủ', path: '/' },
          { label: course.title, path: `/course/${course.id}` },
          { label: 'Đề thi thử', path: `/course/${course.id}/exams` },
          { label: 'Kết quả & Giải thích' }
        ]);
      } else {
        this.renderBreadcrumb('resultBreadcrumb', [
          { label: 'Trang chủ', path: '/' },
          { label: course.title, path: `/course/${course.id}` },
          { label: 'Ôn tập tổng hợp', path: `/course/${course.id}/study` },
          { label: 'Kết quả' }
        ]);
      }
    },

    openExamModeModal(examId) {
      const course = this.getCurrentCourse();
      if (!course || !course.mockExams) return;
      const exam = course.mockExams.find(e => e.id === examId);
      if (!exam) return;

      State.pendingMockExamId = exam.id;
      const titleEl = document.getElementById('examModeModalTitle');
      const subEl = document.getElementById('examModeModalSub');
      if (titleEl) titleEl.textContent = `${exam.title} (${exam.questionCount} câu)`;
      if (subEl) subEl.textContent = `${course.title} · Chọn cách hiển thị đáp án trước khi bắt đầu`;

      const modal = document.getElementById('examModeModal');
      if (modal) modal.classList.remove('hidden');
    },

    closeExamModeModal() {
      const modal = document.getElementById('examModeModal');
      if (modal) modal.classList.add('hidden');
      State.pendingMockExamId = null;
    },

    startMockExam(examId, fromRouter = false, revealMode = 'end') {
      const course = this.getCurrentCourse();
      if (!course || !course.mockExams) return;
      const exam = course.mockExams.find(e => e.id === examId);
      if (!exam) {
        Router.navigate(`/course/${course.id}/exams`, true);
        return;
      }

      const mode = revealMode === 'instant' ? 'instant' : 'end';
      if (!fromRouter) {
        Router.navigate(`/course/${course.id}/exam/${exam.id}/${mode}`);
        return;
      }

      // Build lookup map of original questions by _uid or n
      const qMap = new Map();
      course.chapters.forEach(ch => {
        ch.questions.forEach(q => {
          const uid = q._uid !== undefined ? q._uid : q.n;
          qMap.set(uid, { ...q, _chTitle: ch.short || ch.title });
        });
      });

      const prepared = exam.items.map(item => {
        const rawQ = qMap.get(item.n);
        const perm = item.p;
        const options = perm.map(origIdx => ({
          text: rawQ.o[origIdx],
          isCorrect: origIdx === rawQ.a,
          origIdx
        }));
        return {
          origNumber: rawQ.n,
          chapter: rawQ._chTitle,
          text: rawQ.q,
          options,
          correctOptionIdx: options.findIndex(o => o.isCorrect),
          exp: rawQ.exp || ''
        };
      });

      State.examMode = true;
      State.examRevealMode = mode;
      State.activeMockExamId = exam.id;
      State.activeChapterId = exam.id;
      State.chapterTitle = `${course.title} — ${exam.title}`;
      State.questions = prepared;
      State.userAnswers = {};
      State.currentIndex = 0;

      document.getElementById('quizChapter').textContent = State.chapterTitle;
      this.syncQuizModeUI();
      this.saveSession();
      this.switchView('quiz');
      this.renderCurrentQuestion();
      this.updateDrawerGrid();
      QuestionTimer.hide();
      const modeLabel = mode === 'instant' ? 'Biết đáp án sau mỗi câu' : 'Biết đáp án sau khi làm xong';
      showToast(`Bắt đầu ${exam.title} (${exam.questionCount} câu · ${modeLabel})`);
    },

    isHiddenExamMode() {
      return !!(State.examMode && State.examRevealMode !== 'instant');
    },

    syncQuizModeUI() {
      const isHiddenExam = this.isHiddenExamMode();
      const isAnyExam = !!State.examMode;
      const goodPill = document.getElementById('scoreGoodPill');
      const badPill = document.getElementById('scoreBadPill');
      const examPill = document.getElementById('examAnsweredPill');
      const examSubmitBtn = document.getElementById('examSubmitTopBtn');
      const shuffleBtn = document.getElementById('shuffleBtn');
      const hintBtn = document.getElementById('hintBtn');

      if (goodPill) goodPill.classList.toggle('hidden', isHiddenExam);
      if (badPill) badPill.classList.toggle('hidden', isHiddenExam);
      if (examPill) examPill.classList.toggle('hidden', !isHiddenExam);
      if (examSubmitBtn) examSubmitBtn.classList.toggle('hidden', !isAnyExam);
      if (shuffleBtn) shuffleBtn.classList.toggle('hidden', isAnyExam);
      if (hintBtn) hintBtn.classList.toggle('hidden', isHiddenExam);
    },

    startQuiz(chapterId, customQuestions = null, customTitle = null) {
      State.examMode = false;
      State.activeMockExamId = null;
      LiveMeme.reset();
      this.syncQuizModeUI();
      const current = this.getCurrentCourse();
      if (!current) return;

      State.activeChapterId = chapterId;
      State.userAnswers = {};
      State.currentIndex = 0;

      let rawList = [];
      let title = '';

      if (customQuestions) {
        rawList = customQuestions;
        title = customTitle || 'Luyện tập câu sai';
      } else if (chapterId === 'all') {
        title = `Tổng hợp tất cả – ${current.title}`;
        current.chapters.forEach(c => {
          c.questions.forEach(q => {
            rawList.push({ ...q, _chTitle: c.short || c.title });
          });
        });
      } else {
        const found = current.chapters.find(c => c.id === chapterId);
        if (!found) return;
        title = `${current.title}: ${found.title}`;
        rawList = found.questions.map(q => ({ ...q, _chTitle: found.short || found.title }));
      }

      State.chapterTitle = title;

      // Shuffle question order if enabled
      let prepared = rawList.map(q => prepareQuestion(q, q._chTitle || title, State.shuffleA));
      if (State.shuffleQ) {
        prepared = shuffleArray(prepared);
      }

      // Limit question count if selected
      if (State.limitCount > 0 && State.limitCount < prepared.length) {
        prepared = prepared.slice(0, State.limitCount);
      }

      State.questions = prepared;

      // Đồng bộ tới các bạn khác trong phòng nếu đang ở chế độ Live
      if (State.liveMode) {
        LiveRoom.send({
          type: 'sync_start_quiz',
          subjectId: current.id,
          subjectTitle: current.title,
          chapterId: State.activeChapterId,
          chapterTitle: title,
          questions: prepared,
          mode: State.liveModeType || 'coop',
          timerSeconds: State.liveTimerSeconds !== undefined ? State.liveTimerSeconds : 0
        });
      }

      document.getElementById('quizChapter').textContent = title;
      this.saveSession();
      this.switchView('quiz');
      this.renderCurrentQuestion();
      this.updateDrawerGrid();
      QuestionTimer.start(State.liveTimerSeconds);
    },

    // --- Shuffle Quiz on the Fly (Nút xáo trộn trong màn hình Quiz) ---
    shuffleCurrentQuiz() {
      Sound.shuffle();
      showToast('Đã xáo trộn ngẫu nhiên toàn bộ câu hỏi và đáp án!');

      const newQuestions = shuffleArray(State.questions).map(q => {
        const reorderedOpts = shuffleArray(q.options);
        return {
          ...q,
          options: reorderedOpts,
          correctOptionIdx: reorderedOpts.findIndex(o => o.isCorrect),
          exp: q.exp || ''
        };
      });

      State.questions = newQuestions;
      State.userAnswers = {};
      State.currentIndex = 0;

      // Đồng bộ xáo trộn với phòng Live
      if (State.liveMode) {
        LiveRoom.send({
          type: 'sync_shuffle_quiz',
          questions: newQuestions
        });
      }

      this.saveSession();
      this.renderCurrentQuestion();
      this.updateDrawerGrid();
      QuestionTimer.start(State.liveTimerSeconds);
    },

    // --- Render Question Card ---
    renderCurrentQuestion() {
      const q = State.questions[State.currentIndex];
      if (!q) return;

      const qCard = document.getElementById('qCard');
      qCard.classList.remove('enter');
      void qCard.offsetWidth;
      qCard.classList.add('enter');

      // Meta
      document.getElementById('qCount').textContent = `Câu ${State.currentIndex + 1} / ${State.questions.length}`;
      document.getElementById('qOrigin').textContent = `${q.chapter} (Gốc: Câu ${q.origNumber})`;

      // Question text with HTML
      document.getElementById('qText').innerHTML = q.text;

      // Options
      const letters = ['A', 'B', 'C', 'D'];
      const optContainer = document.getElementById('options');
      optContainer.innerHTML = '';

      const answered = State.userAnswers[State.currentIndex];

      q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'opt';
        btn.dataset.idx = idx;

        let statusIcon = '';
        let feedbackHtml = '';

        if (answered) {
          if (this.isHiddenExamMode()) {
            if (idx === answered.selectedIndex) {
              btn.classList.add('exam-selected');
              statusIcon = '<span class="material-symbols-rounded opt-icon">radio_button_checked</span>';
            }
          } else {
            btn.disabled = true;
            const whoSelected = answered.selectedBy ? ` (${answered.selectedBy})` : '';

            if (idx === q.correctOptionIdx) {
              btn.classList.add('correct');
              statusIcon = '<span class="material-symbols-rounded opt-icon">check_circle</span>';
              feedbackHtml = `<div class="opt-feedback"><span class="material-symbols-rounded">check</span> Đáp án chính xác!${whoSelected}</div>`;
            } else if (idx === answered.selectedIndex) {
              btn.classList.add('wrong');
              btn.classList.add('shake');
              statusIcon = '<span class="material-symbols-rounded opt-icon">cancel</span>';
              feedbackHtml = `<div class="opt-feedback"><span class="material-symbols-rounded">close</span> Chưa chính xác!${whoSelected}</div>`;
            }
          }
        } else if (answered && answered.eliminated && answered.eliminated.includes(idx)) {
          btn.classList.add('eliminated');
          btn.disabled = true;
        }

        btn.innerHTML = `
          <div class="opt-row">
            <span class="opt-letter">${letters[idx]}</span>
            <span class="opt-text">${opt.text}</span>
            ${statusIcon}
          </div>
          ${feedbackHtml}
        `;

        btn.addEventListener('click', () => this.handleOptionClick(idx));
        optContainer.appendChild(btn);
      });

      // Hint box
      const hintBox = document.getElementById('hintBox');
      const hintText = document.getElementById('hintText');
      hintBox.classList.add('hidden');
      hintText.innerHTML = '';

      // Explanation box (Lí do tại sao đúng / sai)
      const expBox = document.getElementById('expBox');
      const expBadge = document.getElementById('expBadge');
      const expContent = document.getElementById('expContent');

      if (!this.isHiddenExamMode() && answered && q.exp) {
        expBox.classList.remove('hidden');
        expBox.classList.remove('correct-theme', 'wrong-theme');
        if (answered.isCorrect) {
          expBox.classList.add('correct-theme');
          expBadge.className = 'exp-badge good';
          expBadge.innerHTML = '<span class="material-symbols-rounded" style="font-size:16px;margin-right:4px;">check</span> Lí do đáp án ĐÚNG';
        } else {
          expBox.classList.add('wrong-theme');
          expBadge.className = 'exp-badge bad';
          expBadge.innerHTML = `<span class="material-symbols-rounded" style="font-size:16px;margin-right:4px;">close</span> Đáp án đúng là <b>${letters[q.correctOptionIdx]}</b> — Giải thích chi tiết`;
        }
        expContent.innerHTML = q.exp;
      } else {
        expBox.classList.add('hidden');
        expContent.innerHTML = '';
      }

      // Update counters & progress
      this.updateScorePills();
      this.updateProgressBar();

      // Navigation buttons
      document.getElementById('prevBtn').disabled = State.currentIndex === 0;
      const nextBtn = document.getElementById('nextBtn');
      if (State.currentIndex === State.questions.length - 1) {
        nextBtn.innerHTML = 'Nộp bài <span class="material-symbols-rounded">flag</span>';
      } else {
        nextBtn.innerHTML = 'Tiếp <span class="material-symbols-rounded">arrow_forward</span>';
      }

      this.updateDrawerGrid();
      FocusWakeup.onQuestionRender(q);
    },

    handleOptionClick(optIndex, isTimeout = false) {
      // Chế độ Đề thi thử (biết đáp án sau khi làm xong): cho phép chọn & đổi đáp án trước khi nộp bài, không lộ đáp án
      if (this.isHiddenExamMode()) {
        const q = State.questions[State.currentIndex];
        const isCorrect = (optIndex >= 0 && optIndex === q.correctOptionIdx);
        State.userAnswers[State.currentIndex] = {
          selectedIndex: optIndex,
          isCorrect: isCorrect,
          selectedBy: 'Bạn'
        };
        Sound.tick();
        this.saveSession();
        this.renderCurrentQuestion();
        return;
      }

      if (State.userAnswers[State.currentIndex]) return; // already answered

      const q = State.questions[State.currentIndex];
      const isCorrect = (optIndex >= 0 && optIndex === q.correctOptionIdx);

      // Nếu đang ở phòng Live chế độ Đấu Điểm (Versus Mode)
      if (State.liveMode && State.liveModeType === 'versus') {
        let points = 0;
        if (isCorrect) {
          if (!QuestionTimer.totalSeconds || QuestionTimer.totalSeconds <= 0) {
            points = 1000;
          } else {
            const t = Math.max(0, QuestionTimer.timeLeft || 0);
            const tot = QuestionTimer.totalSeconds;
            if (t >= tot - 3) {
              points = 1000;
            } else {
              const ratio = t / Math.max(1, tot - 3);
              points = Math.max(200, Math.round(200 + 800 * ratio));
            }
          }
          const myMember = State.members.find(m => m.id === State.currentUser?.id);
          const currentStreak = ((myMember?.streak || 0) + 1);
          const streakBonus = Math.min(250, (currentStreak - 1) * 50);
          points += streakBonus;
          Sound.correct();
          showToast(`+${points} điểm! ${currentStreak >= 2 ? '🔥 Chuỗi ' + currentStreak : ''}`);
        } else {
          Sound.wrong();
          showToast(isTimeout ? '⏰ Hết thời gian làm bài!' : '❌ Chưa chính xác!');
        }

        State.userAnswers[State.currentIndex] = {
          selectedIndex: optIndex,
          isCorrect: isCorrect,
          selectedBy: 'Bạn'
        };

        LiveRoom.send({
          type: 'versus_submit_answer',
          qIndex: State.currentIndex,
          optIndex: optIndex,
          isCorrect: isCorrect,
          timeLeft: QuestionTimer.timeLeft,
          totalTime: QuestionTimer.totalSeconds
        });

        this.saveSession();
        this.renderCurrentQuestion();
        LiveMeme.checkAndShow();
        return;
      }

      // Co-op mode hoặc tự luyện tập cá nhân
      State.userAnswers[State.currentIndex] = {
        selectedIndex: optIndex,
        isCorrect: isCorrect,
        selectedBy: State.userName || 'Bạn'
      };

      if (isCorrect) {
        Sound.correct();
      } else {
        Sound.wrong();
      }
      FocusWakeup.onAnswerResult(isCorrect);

      // ĐỒNG BỘ SANG CÁC BẠN KHÁC TRONG PHÒNG (Co-op: một người chọn cả phòng chọn theo)
      if (State.liveMode) {
        LiveRoom.send({
          type: 'sync_select_option',
          qIndex: State.currentIndex,
          optIndex: optIndex,
          isCorrect: isCorrect
        });
      }

      this.saveSession();
      this.renderCurrentQuestion();
      LiveMeme.checkAndShow();
    },

    // --- Hint (50:50) ---
    useHint() {
      const q = State.questions[State.currentIndex];
      if (State.userAnswers[State.currentIndex]) {
        showToast('Bạn đã trả lời câu này rồi.');
        return;
      }

      const wrongIndices = q.options
        .map((_, i) => i)
        .filter(i => i !== q.correctOptionIdx);

      const shuffledWrong = shuffleArray(wrongIndices).slice(0, 2);

      const optButtons = document.querySelectorAll('#options .opt');
      shuffledWrong.forEach(i => {
        if (optButtons[i]) {
          optButtons[i].classList.add('eliminated');
          optButtons[i].disabled = true;
        }
      });

      const hintBox = document.getElementById('hintBox');
      const hintText = document.getElementById('hintText');
      hintBox.classList.remove('hidden');
      hintText.textContent = `Gợi ý: Đã loại bỏ 2 phương án sai (${shuffledWrong.map(i => ['A','B','C','D'][i]).join(', ')}).`;
      Sound.shuffle();
    },

    updateScorePills() {
      if (this.isHiddenExamMode()) {
        const answeredCount = Object.keys(State.userAnswers).length;
        const examCountEl = document.getElementById('examAnsweredCount');
        if (examCountEl) examCountEl.textContent = `${answeredCount}/${State.questions.length}`;
        return;
      }
      let good = 0;
      let bad = 0;
      Object.values(State.userAnswers).forEach(ans => {
        if (ans.isCorrect) good++;
        else bad++;
      });
      document.getElementById('scoreGood').textContent = good;
      document.getElementById('scoreBad').textContent = bad;
    },

    updateProgressBar() {
      const total = State.questions.length;
      const answeredCount = Object.keys(State.userAnswers).length;
      const pct = total > 0 ? (answeredCount / total) * 100 : 0;
      document.getElementById('progressBar').style.width = pct + '%';
    },

    updateDrawerGrid() {
      const grid = document.getElementById('navGrid');
      if (!grid) return;
      grid.innerHTML = '';

      State.questions.forEach((_, i) => {
        const btn = document.createElement('button');
        btn.textContent = i + 1;
        if (i === State.currentIndex) btn.classList.add('current');

        const ans = State.userAnswers[i];
        if (ans) {
          if (this.isHiddenExamMode()) {
            btn.classList.add('exam-answered');
          } else {
            if (ans.isCorrect) btn.classList.add('good');
            else btn.classList.add('bad');
          }
        }

        btn.addEventListener('click', () => {
          State.currentIndex = i;
          if (State.liveMode) {
            LiveRoom.send({
              type: 'sync_nav_question',
              qIndex: State.currentIndex
            });
          }
          this.renderCurrentQuestion();
          this.toggleDrawer(false);
          QuestionTimer.start(State.liveTimerSeconds);
        });
        grid.appendChild(btn);
      });
    },

    toggleDrawer(open) {
      const d = document.getElementById('drawer');
      const s = document.getElementById('scrim');
      if (open === undefined) {
        open = !d.classList.contains('open');
      }
      d.classList.toggle('open', open);
      s.classList.toggle('show', open);
    },

    nextQuestion() {
      if (State.currentIndex < State.questions.length - 1) {
        State.currentIndex++;
        if (State.liveMode) {
          LiveRoom.send({
            type: 'sync_nav_question',
            qIndex: State.currentIndex
          });
        }
        QuestionTimer.start(State.liveTimerSeconds);
        this.renderCurrentQuestion();
      } else {
        if (State.examMode) {
          const unanswered = State.questions.length - Object.keys(State.userAnswers).length;
          const msg = unanswered > 0
            ? `Bạn còn ${unanswered} câu chưa chọn đáp án. Bạn có chắc muốn nộp bài ngay không?`
            : 'Bạn đã trả lời đủ 50 câu. Xác nhận nộp bài và chấm điểm?';
          if (!confirm(msg)) return;
        }
        QuestionTimer.hide();
        this.finishQuiz();
      }
    },

    prevQuestion() {
      if (State.currentIndex > 0) {
        State.currentIndex--;
        if (State.liveMode) {
          LiveRoom.send({
            type: 'sync_nav_question',
            qIndex: State.currentIndex
          });
        }
        QuestionTimer.start(State.liveTimerSeconds);
        this.renderCurrentQuestion();
      }
    },

    // --- Finish & Result View ---
    finishQuiz() {
      this.toggleDrawer(false);
      this.clearSession();

      const total = State.questions.length;
      let good = 0;
      let bad = 0;
      let skip = 0;

      State.questions.forEach((_, i) => {
        const ans = State.userAnswers[i];
        if (!ans) skip++;
        else if (ans.isCorrect) good++;
        else bad++;
      });

      const pct = Math.round((good / total) * 100);

      // Save high score
      if (State.activeChapterId) {
        const current = this.getCurrentCourse();
        const scoreKey = current ? `${current.id}_${State.activeChapterId}` : State.activeChapterId;
        const prev = State.highScores[scoreKey];
        if (!prev || pct > prev.pct) {
          State.highScores[scoreKey] = { score: good, total, pct };
          localStorage.setItem('sh_highscores', JSON.stringify(State.highScores));
          this.renderHome();
        }
      }

      // Display result
      document.getElementById('resPercent').textContent = pct + '%';
      document.getElementById('resGood').textContent = good;
      document.getElementById('resBad').textContent = bad;
      document.getElementById('resSkip').textContent = skip;

      const scale10 = total > 0 ? ((good / total) * 10).toFixed(1) : '0.0';

      // Lưu lịch sử kết quả tổng kết cho Đề thi thử
      if (State.examMode && State.activeMockExamId) {
        const current = this.getCurrentCourse();
        if (current) {
          const exam = (current.mockExams || []).find(e => e.id === State.activeMockExamId);
          this.saveExamAttempt(current, {
            id: `att_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
            examId: State.activeMockExamId,
            examTitle: exam ? exam.title : State.chapterTitle,
            score: good,
            wrong: bad,
            skip: skip,
            total: total,
            pct: pct,
            scale10: scale10,
            revealMode: State.examRevealMode || 'end',
            timestamp: Date.now(),
            userAnswers: { ...State.userAnswers }
          });
        }
      }
      let title = State.examMode ? `Điểm thi thử: ${scale10} / 10` : 'Rất xuất sắc!';
      let sub = State.examMode
        ? `Bạn làm đúng ${good}/${total} câu (${pct}%). Xem lại đáp án đúng và giải thích chi tiết từng câu bên dưới.`
        : 'Cả nhóm đã nắm rất vững kiến thức phần này.';
      if (!State.examMode) {
        if (pct < 50) {
          title = 'Cần ôn tập thêm!';
          sub = 'Hãy xem lại các câu sai bên dưới và thảo luận cùng nhau nhé.';
        } else if (pct < 80) {
          title = 'Kết quả khá tốt!';
          sub = 'Tiếp tục luyện tập cùng nhau để đạt điểm tuyệt đối nhé.';
        }
      }

      if (State.examMode) {
        State.reviewFilter = 'all';
        const rf = document.getElementById('reviewFilter');
        if (rf) {
          rf.querySelectorAll('button').forEach(b => {
            b.classList.toggle('on', b.dataset.f === 'all');
          });
        }
      }

      document.getElementById('resTitle').textContent = title;
      document.getElementById('resSub').textContent = sub;

      const circumference = 326.7;
      const offset = circumference - (pct / 100) * circumference;
      const ringFg = document.getElementById('ringFg');
      ringFg.style.strokeDashoffset = circumference;
      setTimeout(() => {
        ringFg.style.strokeDashoffset = offset;
      }, 100);

      if (pct >= 80) {
        launchConfetti();
      }

      this.renderReviewList();
      this.switchView('result');
    },

    renderReviewList() {
      const container = document.getElementById('reviewList');
      if (!container) return;
      container.innerHTML = '';

      const letters = ['A', 'B', 'C', 'D'];
      const showAll = State.reviewFilter === 'all';

      let itemsCount = 0;

      State.questions.forEach((q, i) => {
        const ans = State.userAnswers[i];
        const isWrong = !ans || !ans.isCorrect;

        if (!showAll && !isWrong) return;

        itemsCount++;
        const item = document.createElement('div');
        item.className = 'rv-item';

        const correctOpt = q.options[q.correctOptionIdx];
        const userOpt = ans ? q.options[ans.selectedIndex] : null;

        let statusLine = '';
        if (!ans) {
          statusLine = `
            <div class="rv-line skip">
              <span class="material-symbols-rounded">help</span>
              <span>Chưa trả lời</span>
            </div>
          `;
        } else if (!ans.isCorrect) {
          const by = ans.selectedBy ? ` (${ans.selectedBy} chọn)` : '';
          statusLine = `
            <div class="rv-line no">
              <span class="material-symbols-rounded">close</span>
              <span>Nhóm chọn: <b>${letters[ans.selectedIndex]}.</b> ${userOpt ? userOpt.text : ''}${by}</span>
            </div>
          `;
        }

        const correctLine = `
          <div class="rv-line ok">
            <span class="material-symbols-rounded">check</span>
            <span>Đáp án đúng: <b>${letters[q.correctOptionIdx]}.</b> ${correctOpt.text}</span>
          </div>
        `;

        const expLine = q.exp ? `
          <div class="rv-exp">
            <span class="material-symbols-rounded">school</span>
            <div>
              <strong>Lý do & Giải thích:</strong> ${q.exp}
            </div>
          </div>
        ` : '';

        item.innerHTML = `
          <div class="rv-q">
            <span class="rv-num">#${i + 1}</span>
            <span>${q.text}</span>
          </div>
          ${statusLine}
          ${correctLine}
          ${expLine}
        `;
        container.appendChild(item);
      });

      if (itemsCount === 0) {
        container.innerHTML = `<div class="rv-empty">Chúc mừng! Bạn không có câu sai nào trong danh sách.</div>`;
      }
    },

    retryWrongQuestions() {
      const wrongList = [];
      State.questions.forEach((q, i) => {
        const ans = State.userAnswers[i];
        if (!ans || !ans.isCorrect) {
          wrongList.push({
            n: q.origNumber,
            q: q.text,
            o: q.options.map(o => o.text),
            a: q.correctOptionIdx,
            exp: q.exp,
            _chTitle: q.chapter
          });
        }
      });

      if (wrongList.length === 0) {
        showToast('Bạn không có câu sai nào để làm lại!');
        return;
      }

      this.startQuiz(State.activeChapterId, wrongList, `Làm lại ${wrongList.length} câu sai`);
    },

    saveSession() {
      if (State.liveMode) return; // In live mode, server holds state
      if (State.questions.length === 0) return;
      const payload = {
        activeChapterId: State.activeChapterId,
        chapterTitle: State.chapterTitle,
        questions: State.questions,
        currentIndex: State.currentIndex,
        userAnswers: State.userAnswers,
        examMode: !!State.examMode,
        examRevealMode: State.examRevealMode || 'end',
        activeMockExamId: State.activeMockExamId || null,
        timestamp: Date.now()
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    },

    clearSession() {
      localStorage.removeItem(STORAGE_KEY);
      this.checkResumeState();
    },

    checkResumeState() {
      const raw = localStorage.getItem(STORAGE_KEY);
      const card = document.getElementById('resumeCard');
      const info = document.getElementById('resumeInfo');
      if (!card || !info) return;

      if (!raw || State.liveMode || !State.currentSubjectId) {
        card.classList.add('hidden');
        return;
      }

      try {
        const data = JSON.parse(raw);
        const answeredCount = Object.keys(data.userAnswers || {}).length;
        info.textContent = `${data.chapterTitle} • Đã làm ${answeredCount}/${data.questions.length} câu`;
        card.classList.remove('hidden');
      } catch (e) {
        card.classList.add('hidden');
      }
    },

    resumeSession() {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      try {
        const data = JSON.parse(raw);
        State.activeChapterId = data.activeChapterId;
        State.chapterTitle = data.chapterTitle;
        State.questions = data.questions;
        State.currentIndex = data.currentIndex || 0;
        State.userAnswers = data.userAnswers || {};
        State.examMode = !!data.examMode;
        State.examRevealMode = data.examRevealMode || 'end';
        State.activeMockExamId = data.activeMockExamId || null;

        document.getElementById('quizChapter').textContent = State.chapterTitle;
        this.syncQuizModeUI();
        this.switchView('quiz');
        this.renderCurrentQuestion();
        this.updateDrawerGrid();
        showToast('Đã khôi phục bài làm dở của bạn!');
      } catch (e) {
        this.clearSession();
      }
    },

    // --- Event Bindings ---
    bindEvents() {
      // Theme toggle
      document.getElementById('themeBtn').addEventListener('click', () => this.toggleTheme());

      // Brand / Home click -> Về Trang chủ (#/)
      const homeBtn = document.getElementById('homeBtn');
      if (homeBtn) {
        homeBtn.addEventListener('click', () => {
          if (State.currentView === 'quiz') {
            if (confirm('Bạn có muốn tạm dừng bài làm và quay về Trang chủ?')) {
              this.saveSession();
              Router.navigate('/');
            }
          } else {
            Router.navigate('/');
          }
        });
      }

      // Topbar Navigation Links
      const navHomeBtn = document.getElementById('navHomeBtn');
      if (navHomeBtn) navHomeBtn.addEventListener('click', () => Router.navigate('/'));

      const navLiveLobbyBtn = document.getElementById('navLiveLobbyBtn');
      if (navLiveLobbyBtn) navLiveLobbyBtn.addEventListener('click', () => Router.navigate('/live'));

      // Level 1 (Home): Quick Study button, Live button & Subject Card Delegation
      const homeQuickStudyBtn = document.getElementById('homeQuickStudyBtn');
      if (homeQuickStudyBtn) {
        homeQuickStudyBtn.addEventListener('click', () => {
          const grid = document.getElementById('homeCoursesGrid');
          if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }

      const homeLiveBtn = document.getElementById('homeLiveBtn');
      if (homeLiveBtn) homeLiveBtn.addEventListener('click', () => Router.navigate('/live'));

      const homeCoursesGrid = document.getElementById('homeCoursesGrid');
      if (homeCoursesGrid) {
        homeCoursesGrid.addEventListener('click', (e) => {
          const addBtn = e.target.closest('#openAddSubjectBtn');
          if (addBtn) {
            const modal = document.getElementById('addSubjectModal');
            if (modal) modal.classList.remove('hidden');
            return;
          }
          const card = e.target.closest('.subject-card[data-subject-id]');
          if (!card) return;
          const sId = card.dataset.subjectId;
          if (sId) {
            Sound.shuffle();
            Router.navigate(`/course/${sId}`);
          }
        });
      }

      // Level 2 (Course Overview): Back to Home & 2 Mode Choice Cards
      const overviewBackHomeBtn = document.getElementById('overviewBackHomeBtn');
      if (overviewBackHomeBtn) overviewBackHomeBtn.addEventListener('click', () => Router.navigate('/'));

      const goStudyModeBtn = document.getElementById('goStudyModeBtn');
      if (goStudyModeBtn) {
        goStudyModeBtn.addEventListener('click', () => {
          const c = this.getCurrentCourse();
          if (c) Router.navigate(`/course/${c.id}/study`);
        });
      }

      const goExamsModeBtn = document.getElementById('goExamsModeBtn');
      if (goExamsModeBtn) {
        goExamsModeBtn.addEventListener('click', () => {
          const c = this.getCurrentCourse();
          if (c) Router.navigate(`/course/${c.id}/exams`);
        });
      }

      // Level 3 (Study Bank): Back to Course Overview
      const studyBackOverviewBtn = document.getElementById('studyBackOverviewBtn');
      if (studyBackOverviewBtn) {
        studyBackOverviewBtn.addEventListener('click', () => {
          const c = this.getCurrentCourse();
          Router.navigate(c ? `/course/${c.id}` : '/');
        });
      }

      // Level 4A (Mock Exams List): Back to Course Overview
      const examsBackOverviewBtn = document.getElementById('examsBackOverviewBtn');
      if (examsBackOverviewBtn) {
        examsBackOverviewBtn.addEventListener('click', () => {
          const c = this.getCurrentCourse();
          Router.navigate(c ? `/course/${c.id}` : '/');
        });
      }

      // Live Lobby: Back to Home
      const lobbyBackWelcomeBtn = document.getElementById('lobbyBackWelcomeBtn');
      if (lobbyBackWelcomeBtn) lobbyBackWelcomeBtn.addEventListener('click', () => Router.navigate('/'));

      // Level 4B (Quiz / Exam): Back Button
      const quizBackBtn = document.getElementById('quizBackBtn');
      if (quizBackBtn) {
        quizBackBtn.addEventListener('click', () => {
          if (confirm('Bạn có muốn thoát bài làm hiện tại? Tiến độ sẽ được lưu lại.')) {
            this.saveSession();
            const c = this.getCurrentCourse();
            if (c) {
              Router.navigate(State.examMode ? `/course/${c.id}/exams` : `/course/${c.id}/study`);
            } else {
              Router.navigate('/');
            }
          }
        });
      }

      // Result View: Back Button
      const resultBackBtn = document.getElementById('resultBackBtn');
      if (resultBackBtn) {
        resultBackBtn.addEventListener('click', () => {
          const c = this.getCurrentCourse();
          const wasExam = State.examMode;
          State.examMode = false;
          State.activeMockExamId = null;
          this.syncQuizModeUI();
          if (c) {
            Router.navigate(wasExam ? `/course/${c.id}/exams` : `/course/${c.id}/study`);
          } else {
            Router.navigate('/');
          }
        });
      }

      // Add Subject Modal events
      const addModal = document.getElementById('addSubjectModal');
      const closeAddModal = document.getElementById('closeAddSubjectModal');
      const gotItBtn = document.getElementById('gotItBtn');
      const copyTplBtn = document.getElementById('copySubjectTemplateBtn');

      if (closeAddModal && addModal) {
        closeAddModal.addEventListener('click', () => addModal.classList.add('hidden'));
      }
      if (gotItBtn && addModal) {
        gotItBtn.addEventListener('click', () => addModal.classList.add('hidden'));
      }
      if (addModal) {
        addModal.addEventListener('click', (e) => {
          if (e.target === addModal) addModal.classList.add('hidden');
        });
      }
      if (copyTplBtn) {
        copyTplBtn.addEventListener('click', () => {
          const codeEl = document.getElementById('subjectTemplateCode');
          if (codeEl && navigator.clipboard) {
            navigator.clipboard.writeText(codeEl.textContent).then(() => {
              showToast('Đã sao chép cấu trúc môn mẫu vào Clipboard!');
            }).catch(() => {
              prompt('Sao chép cấu trúc dưới đây:', codeEl.textContent);
            });
          }
        });
      }

      // Level 3: Lọc theo chương
      const studyFilterPills = document.getElementById('studyFilterPills');
      if (studyFilterPills) {
        studyFilterPills.addEventListener('click', (e) => {
          const pill = e.target.closest('.study-filter-pill');
          if (!pill) return;
          State.studyBankFilter = pill.dataset.ch || 'all';
          State.studyBankPage = 1;
          const course = this.getCurrentCourse();
          if (course) this.saveStudyProgress(course.id);
          this.renderStudyBank(course);
        });
      }

      // Level 3: Nút Làm tiếp câu chưa làm
      const studyContinueBtn = document.getElementById('studyContinueBtn');
      if (studyContinueBtn) {
        studyContinueBtn.addEventListener('click', () => {
          this.continueStudyFromNextUnanswered();
        });
      }

      // Level 3: Tìm kiếm nhanh
      const studySearchInput = document.getElementById('studySearchInput');
      if (studySearchInput) {
        studySearchInput.addEventListener('input', (e) => {
          State.studyBankSearch = e.target.value || '';
          State.studyBankPage = 1;
          this.renderStudyBank(this.getCurrentCourse());
        });
      }

      // Level 3: Đổi số câu mỗi trang (10 / 15 / 20)
      const pageSizeSelect = document.getElementById('studyPageSizeSelect');
      if (pageSizeSelect) {
        pageSizeSelect.addEventListener('change', (e) => {
          State.studyBankPageSize = parseInt(e.target.value, 10) || 15;
          State.studyBankPage = 1;
          const course = this.getCurrentCourse();
          if (course) this.saveStudyProgress(course.id);
          this.renderStudyBank(course);
        });
      }

      // Level 3: Phân trang (Top & Bottom)
      ['studyPaginationTop', 'studyPaginationBottom'].forEach(pgId => {
        const pgEl = document.getElementById(pgId);
        if (!pgEl) return;
        pgEl.addEventListener('click', (e) => {
          const btn = e.target.closest('.pg-btn[data-page]');
          if (!btn || btn.disabled) return;
          const targetPage = parseInt(btn.dataset.page, 10);
          if (!isNaN(targetPage) && targetPage >= 1) {
            State.studyBankPage = targetPage;
            const course = this.getCurrentCourse();
            if (course) this.saveStudyProgress(course.id);
            this.renderStudyBank(course);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      });

      // Level 3: Click chọn đáp án trực tiếp trong ngân hàng ôn tập
      const studyBankList = document.getElementById('studyBankList');
      if (studyBankList) {
        studyBankList.addEventListener('click', (e) => {
          const optBtn = e.target.closest('.sb-opt');
          if (!optBtn || optBtn.disabled) return;
          const uid = parseInt(optBtn.dataset.uid, 10);
          const optIdx = parseInt(optBtn.dataset.opt, 10);
          if (!isNaN(uid) && !isNaN(optIdx)) {
            this.handleStudyBankSelect(uid, optIdx);
          }
        });
      }

      // Level 3: Chuyển sang làm từng câu dạng thẻ Quiz
      const studyLaunchQuizBtn = document.getElementById('studyLaunchQuizBtn');
      if (studyLaunchQuizBtn) {
        studyLaunchQuizBtn.addEventListener('click', () => {
          this.startQuiz(State.studyBankFilter || 'all');
        });
      }

      // Level 3: Đặt lại các đáp án đã chọn
      const studyResetBtn = document.getElementById('studyResetBtn');
      if (studyResetBtn) {
        studyResetBtn.addEventListener('click', () => {
          const course = this.getCurrentCourse();
          if (!course) return;
          if (!confirm('Bạn có chắc muốn xóa toàn bộ tiến độ ôn tập đã lưu của môn này?')) return;
          Object.keys(State.studyBankAnswers).forEach(k => {
            if (k.startsWith(course.id + '_')) delete State.studyBankAnswers[k];
          });
          this.clearStudyProgress(course.id);
          State.studyBankPage = 1;
          this.renderStudyBank(course);
          showToast('Đã đặt lại toàn bộ tiến độ ôn tập!');
        });
      }

      // Level 4A: Xem lại bài trong Lịch sử kết quả thi thử & Xóa lịch sử
      const examHistoryList = document.getElementById('examHistoryList');
      if (examHistoryList) {
        examHistoryList.addEventListener('click', (e) => {
          const btn = e.target.closest('.view-past-exam-btn[data-attempt-id]');
          if (!btn) return;
          this.viewPastExamResult(btn.dataset.attemptId);
        });
      }

      const clearExamHistoryBtn = document.getElementById('clearExamHistoryBtn');
      if (clearExamHistoryBtn) {
        clearExamHistoryBtn.addEventListener('click', () => {
          const course = this.getCurrentCourse();
          if (!course) return;
          if (!confirm(`Xóa toàn bộ lịch sử kết quả thi thử của môn "${course.title}"?`)) return;
          this.clearExamHistory(course.id);
          this.renderExamSummary(course);
          showToast('Đã xóa lịch sử kết quả thi thử!');
        });
      }

      // Level 4A: Chọn Đề thi thử -> mở modal chọn chế độ xem đáp án (sau khi làm xong / sau mỗi câu)
      const mockExamGrid = document.getElementById('mockExamGrid');
      if (mockExamGrid) {
        mockExamGrid.addEventListener('click', (e) => {
          const card = e.target.closest('.mock-exam-card[data-exam-id]');
          if (!card) return;
          this.openExamModeModal(card.dataset.examId);
        });
      }

      // Modal chọn chế độ xem đáp án Đề thi thử
      const examModeModal = document.getElementById('examModeModal');
      const closeExamModeModal = document.getElementById('closeExamModeModal');
      const chooseExamEndBtn = document.getElementById('chooseExamEndBtn');
      const chooseExamInstantBtn = document.getElementById('chooseExamInstantBtn');

      if (closeExamModeModal) closeExamModeModal.addEventListener('click', () => this.closeExamModeModal());
      if (examModeModal) {
        examModeModal.addEventListener('click', (e) => {
          if (e.target === examModeModal) this.closeExamModeModal();
        });
      }
      if (chooseExamEndBtn) {
        chooseExamEndBtn.addEventListener('click', () => {
          const id = State.pendingMockExamId;
          this.closeExamModeModal();
          if (id) this.startMockExam(id, false, 'end');
        });
      }
      if (chooseExamInstantBtn) {
        chooseExamInstantBtn.addEventListener('click', () => {
          const id = State.pendingMockExamId;
          this.closeExamModeModal();
          if (id) this.startMockExam(id, false, 'instant');
        });
      }

      // Exam Mode: Nút Nộp bài nhanh trên thanh công cụ Quiz
      const examSubmitTopBtn = document.getElementById('examSubmitTopBtn');
      if (examSubmitTopBtn) {
        examSubmitTopBtn.addEventListener('click', () => {
          const unanswered = State.questions.length - Object.keys(State.userAnswers).length;
          const msg = unanswered > 0
            ? `Bạn còn ${unanswered} câu chưa chọn đáp án. Bạn có chắc muốn nộp bài ngay không?`
            : 'Bạn đã trả lời đủ câu hỏi. Xác nhận nộp bài và chấm điểm?';
          if (confirm(msg)) {
            this.finishQuiz();
          }
        });
      }

      // Resume actions
      const resumeBtn = document.getElementById('resumeBtn');
      if (resumeBtn) resumeBtn.addEventListener('click', () => this.resumeSession());
      const discardBtn = document.getElementById('discardBtn');
      if (discardBtn) discardBtn.addEventListener('click', () => this.clearSession());

      // Quiz Navigation
      document.getElementById('prevBtn').addEventListener('click', () => this.prevQuestion());
      document.getElementById('nextBtn').addEventListener('click', () => this.nextQuestion());
      document.getElementById('hintBtn').addEventListener('click', () => this.useHint());

      // Toolbar buttons
      document.getElementById('shuffleBtn').addEventListener('click', () => this.shuffleCurrentQuiz());
      document.getElementById('gridBtn').addEventListener('click', () => this.toggleDrawer(true));
      document.getElementById('closeDrawer').addEventListener('click', () => this.toggleDrawer(false));
      document.getElementById('scrim').addEventListener('click', () => {
        this.toggleDrawer(false);
        LiveRoom.toggleChat(false);
      });
      document.getElementById('finishBtn').addEventListener('click', () => {
        if (confirm('Bạn có chắc chắn muốn nộp bài kiểm tra ngay bây giờ?')) {
          this.finishQuiz();
        }
      });

      // Result View actions
      document.getElementById('reviewWrongBtn').addEventListener('click', () => this.retryWrongQuestions());
      document.getElementById('retryBtn').addEventListener('click', () => {
        if (State.examMode && State.activeMockExamId) {
          this.startMockExam(State.activeMockExamId, true, State.examRevealMode || 'end');
        } else {
          this.shuffleCurrentQuiz();
          this.switchView('quiz');
        }
      });
      const backHomeBtn = document.getElementById('backHomeBtn');
      if (backHomeBtn) {
        backHomeBtn.addEventListener('click', () => {
          const c = this.getCurrentCourse();
          const wasExam = State.examMode;
          State.examMode = false;
          State.activeMockExamId = null;
          this.syncQuizModeUI();
          if (c && wasExam) {
            Router.navigate(`/course/${c.id}/exams`);
          } else if (c) {
            Router.navigate(`/course/${c.id}`);
          } else {
            Router.navigate('/');
          }
        });
      }

      // Review filter toggle
      const reviewFilter = document.getElementById('reviewFilter');
      if (reviewFilter) {
        reviewFilter.addEventListener('click', (e) => {
          const btn = e.target.closest('button');
          if (!btn) return;
          reviewFilter.querySelectorAll('button').forEach(b => b.classList.remove('on'));
          btn.classList.add('on');
          State.reviewFilter = btn.dataset.f;
          this.renderReviewList();
        });
      }

      // Live Room Events (nếu có form inline)
      const joinRoomBtn = document.getElementById('joinRoomBtn');
      if (joinRoomBtn) {
        joinRoomBtn.addEventListener('click', () => {
          const nameInput = document.getElementById('userNameInput');
          const roomInput = document.getElementById('roomIdInput');
          const name = (nameInput?.value || '').trim() || 'Bạn ' + Math.floor(Math.random() * 90 + 10);
          const room = (roomInput?.value || '').trim() || 'SHDC';
          if (nameInput) nameInput.value = name;
          LiveRoom.connect(room, name);
        });
      }

      const shareBtn = document.getElementById('shareRoomBtn');
      if (shareBtn) {
        shareBtn.addEventListener('click', async () => {
          let urlToShare = window.location.href;
          try {
            const res = await fetch('/api/tunnel-url');
            const data = await res.json();
            if (data && data.url) {
              urlToShare = data.url;
            }
          } catch (e) {}

          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(urlToShare).then(() => {
              showToast('Đã sao chép link web! Gửi link này cho bạn bè nhé.');
            }).catch(() => {
              prompt('Sao chép link dưới đây để gửi cho bạn bè:', urlToShare);
            });
          } else {
            prompt('Sao chép link dưới đây để gửi cho bạn bè:', urlToShare);
          }
        });
      }

      document.getElementById('leaveRoomBtn').addEventListener('click', () => {
        if (confirm('Bạn có chắc chắn muốn rời khỏi phòng học Live?')) {
          LiveRoom.exitLiveMode();
        }
      });

      // Lựa chọn chế độ thi đấu (Co-op vs Versus)
      const modeSelector = document.getElementById('liveModeSelector');
      if (modeSelector) {
        modeSelector.addEventListener('click', (e) => {
          const btn = e.target.closest('button[data-mode]');
          if (!btn) return;
          modeSelector.querySelectorAll('button').forEach(b => b.classList.remove('on'));
          btn.classList.add('on');
          State.liveModeType = btn.dataset.mode;
          showToast(`Chế độ Live: ${State.liveModeType === 'versus' ? 'Versus (Đấu điểm tốc độ)' : 'Co-op (Học chung)'}`);
        });
      }

      // Lựa chọn thời gian mỗi câu (Không giới hạn, 30s, 45s, 60s, 90s)
      const timerSelector = document.getElementById('liveTimerSelector');
      if (timerSelector) {
        timerSelector.addEventListener('click', (e) => {
          const btn = e.target.closest('button[data-timer]');
          if (!btn) return;
          timerSelector.querySelectorAll('button').forEach(b => b.classList.remove('on'));
          btn.classList.add('on');
          const t = parseInt(btn.dataset.timer, 10);
          State.liveTimerSeconds = isNaN(t) ? 0 : t;
          showToast(State.liveTimerSeconds > 0 ? `Thời gian làm bài: ${State.liveTimerSeconds}s / câu` : 'Thời gian làm bài: Không giới hạn (học nhóm thoải mái)');
        });
      }

      // Nút Micro WebRTC để đàm thoại
      const voiceMicBtn = document.getElementById('voiceMicBtn');
      if (voiceMicBtn) {
        voiceMicBtn.addEventListener('click', () => VoiceChat.toggleMic());
      }

      // Nút Xem bảng xếp hạng trực tiếp
      const showLbBtn = document.getElementById('showLeaderboardBtn');
      if (showLbBtn) {
        showLbBtn.addEventListener('click', () => Leaderboard.show());
      }

      // Nút Bật/Tắt âm thanh
      const topSoundBtn = document.getElementById('soundToggleBtn');
      if (topSoundBtn) topSoundBtn.addEventListener('click', () => Sound.toggleMute());
      const qSoundBtn = document.getElementById('quizSoundBtn');
      if (qSoundBtn) qSoundBtn.addEventListener('click', () => Sound.toggleMute());

      // Keyboard navigation
      window.addEventListener('keydown', (e) => {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

        if (State.currentView === 'quiz') {
          const key = e.key.toUpperCase();
          if (['A', 'B', 'C', 'D'].includes(key)) {
            const idx = ['A', 'B', 'C', 'D'].indexOf(key);
            this.handleOptionClick(idx);
          } else if (['1', '2', '3', '4'].includes(key)) {
            const idx = parseInt(key, 10) - 1;
            this.handleOptionClick(idx);
          } else if (e.key === 'ArrowRight') {
            this.nextQuestion();
          } else if (e.key === 'ArrowLeft') {
            this.prevQuestion();
          } else if (key === 'H') {
            this.useHint();
          } else if (e.key === 'Escape') {
            this.toggleDrawer(false);
            FloatingChat.closeWindow();
            Sidebar.toggle(false);
            const lbModal = document.getElementById('liveLeaderboardModal');
            if (lbModal) lbModal.classList.add('hidden');
          }
        }
      });
    }
  };

  // Launch on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => App.init());
  } else {
    App.init();
  }
})();
