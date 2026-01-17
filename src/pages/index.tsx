import React, { useState } from 'react';
import { Code, Download, Play, Loader2, Globe, RotateCcw, Sparkles } from 'lucide-react';

export default function YBStudio() {
  const [prompt, setPrompt] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const generateSite = async () => {
    if (!prompt) return;
    setHasStarted(true);
    setIsGenerating(true);
    // Simulation d'appel API
    setTimeout(() => {
      setGeneratedCode("<div style='padding:50px; text-align:center;'><h1>Bienvenue sur votre nouveau site</h1><p>Généré avec élégance par YB Studio.</p></div>");
      setIsGenerating(false);
    }, 3000);
  };

  return (
    <div style={{ 
      display: 'flex', 
      height: '100vh', 
      background: 'radial-gradient(circle at top center, #1a1a2e 0%, #0a0a0c 100%)', // Dégradé premium
      color: '#fff', 
      fontFamily: '"Plus Jakarta Sans", sans-serif',
      overflow: 'hidden',
      position: 'relative'
    }}>
      
      {/* 1. BARRE DE RECHERCHE / MENU LATÉRAL */}
      <div style={{ 
        width: hasStarted ? '380px' : '100%', 
        padding: '40px', 
        borderRight: hasStarted ? '1px solid rgba(255,255,255,0.1)' : 'none', 
        display: 'flex', 
        flexDirection: 'column',
        justifyContent: hasStarted ? 'flex-start' : 'center',
        alignItems: 'center',
        transition: 'all 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
        zIndex: 20,
        backdropFilter: hasStarted ? 'blur(10px)' : 'none',
      }}>
        <h1 style={{ 
          fontSize: hasStarted ? '24px' : '64px', 
          fontWeight: '800', 
          letterSpacing: '-1px', 
          marginBottom: hasStarted ? '40px' : '20px',
          background: 'linear-gradient(to bottom, #fff, #888)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          transition: 'all 0.8s ease'
        }}>
          YB STUDIO
        </h1>
        
        <div style={{ 
          width: '100%', 
          maxWidth: hasStarted ? '100%' : '650px', 
          textAlign: 'center',
          transition: 'all 0.8s ease' 
        }}>
          {!hasStarted && (
            <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '40px', fontSize: '18px', fontWeight: '300' }}>
              L'IA au service de votre vision créative.
            </p>
          )}
          
          <div style={{ position: 'relative' }}>
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Décrivez l'expérience que vous souhaitez créer..."
              style={{ 
                width: '100%', 
                height: hasStarted ? '150px' : '80px', 
                backgroundColor: 'rgba(255, 255, 255, 0.03)', 
                color: '#fff', 
                border: '1px solid rgba(255, 255, 255, 0.1)', 
                borderRadius: '20px', 
                padding: '20px', 
                marginBottom: '20px',
                fontSize: '16px',
                outline: 'none',
                resize: 'none',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                transition: 'all 0.4s ease'
              }}
            />
            <Sparkles size={20} style={{ position: 'absolute', right: '20px', top: '20px', color: 'rgba(255,255,255,0.2)' }} />
          </div>

          <button 
            onClick={generateSite}
            disabled={isGenerating}
            style={{ 
              width: '100%', 
              padding: '20px', 
              backgroundColor: isGenerating ? 'transparent' : '#fff', 
              color: isGenerating ? '#fff' : '#000', 
              border: isGenerating ? '1px solid rgba(255,255,255,0.2)' : 'none', 
              borderRadius: '16px', 
              fontWeight: '600', 
              cursor: isGenerating ? 'not-allowed' : 'pointer',
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center', 
              gap: '12px',
              fontSize: '15px',
              boxShadow: isGenerating ? 'none' : '0 10px 25px rgba(255,255,255,0.1)',
              transition: 'all 0.3s ease'
            }}
          >
            {isGenerating ? <Loader2 className="animate-spin" size={20} /> : <Play size={18} fill="currentColor" />}
            {isGenerating ? 'ALCHIMIE EN COURS...' : 'LANCER LA CRÉATION'}
          </button>
        </div>
      </div>

      {/* 2. LE CANVAS (APERÇU DU SITE) */}
      <div style={{ 
        flex: 1, 
        position: 'relative',
        transform: hasStarted ? 'translateX(0)' : 'translateX(50px)',
        opacity: hasStarted ? 1 : 0,
        transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1)',
        backgroundColor: '#f8f9fa', // Gris très clair pour le contraste
        margin: hasStarted ? '20px' : '0',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 40px 100px rgba(0,0,0,0.8)'
      }}>
        
        {/* TOP BAR PREMIUM */}
        <div style={{ 
          height: '80px', 
          borderBottom: '1px solid rgba(0,0,0,0.05)', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          padding: '0 30px',
          backgroundColor: '#fff'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ff5f57' }} />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#febc2e' }} />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#28c840' }} />
            <span style={{ marginLeft: '20px', color: '#888', fontSize: '12px', fontWeight: '500', letterSpacing: '1px' }}>VUE RÉELLE</span>
          </div>
          
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={() => setHasStarted(false)} style={iconButtonStyle} title="Recommencer">
              <RotateCcw size={18} />
            </button>
            <button style={textButtonStyle}><Code size={16} /> CODE</button>
            <button style={{ ...textButtonStyle, backgroundColor: '#000', color: '#fff' }}><Download size={16} /> EXPORTER</button>
          </div>
        </div>

        {/* ZONE DE RENDU */}
        <div style={{ flex: 1, height: 'calc(100% - 80px)', overflowY: 'auto', backgroundColor: '#fff' }}>
            {isGenerating ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#000' }}>
                <Loader2 size={48} className="animate-spin" style={{ marginBottom: '20px', opacity: 0.2 }} />
                <p style={{ fontWeight: '500', letterSpacing: '0.5px' }}>Architecture du site en cours...</p>
              </div>
            ) : (
              <div dangerouslySetInnerHTML={{ __html: generatedCode || '<div style="display:flex; align-items:center; justify-content:center; height:100%; color:#ccc;">Prêt pour la génération</div>' }} />
            )}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;500;800&display=swap');
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
}

const iconButtonStyle = {
  display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px',
  backgroundColor: '#f1f1f1', color: '#000', border: 'none', borderRadius: '12px', cursor: 'pointer', transition: '0.2s'
};

const textButtonStyle = {
  display: 'flex', alignItems: 'center', gap: '8px', padding: '0 20px', height: '40px',
  backgroundColor: '#f1f1f1', color: '#000', border: 'none', borderRadius: '12px', fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: '0.2s'
};