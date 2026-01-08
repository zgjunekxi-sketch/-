
import React, { useState } from 'react';
import Header from './components/Header';
import FileUploader from './components/FileUploader';
import DataTable from './components/DataTable';
import { AppState } from './types';
import { extractTableFromImage } from './services/geminiService';
import { downloadAsExcel } from './services/excelService';
import { Sparkles, Loader2, AlertCircle, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    image: null,
    isProcessing: false,
    data: null,
    error: null,
  });

  const handleImageSelect = (base64: string) => {
    setState(prev => ({ ...prev, image: base64, data: null, error: null }));
  };

  const handleClear = () => {
    setState({ image: null, isProcessing: false, data: null, error: null });
  };

  const processImage = async () => {
    if (!state.image) return;

    setState(prev => ({ ...prev, isProcessing: true, error: null }));
    try {
      const extractedData = await extractTableFromImage(state.image);
      setState(prev => ({
        ...prev,
        isProcessing: false,
        data: extractedData,
      }));
    } catch (err: any) {
      console.error(err);
      setState(prev => ({
        ...prev,
        isProcessing: false,
        error: err.message || "处理图片失败，请检查图片清晰度后重试。",
      }));
    }
  };

  const handleDownload = () => {
    if (state.data) {
      downloadAsExcel(state.data, `提取数据_${new Date().getTime()}.xlsx`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 gap-12">
          {/* 上传部分 */}
          <section className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
                将图片转换为 <span className="text-blue-600">电子表格</span>
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                无论是发票、清单还是打印的表格，AI 都能帮您快速数字化。
              </p>
            </div>

            <FileUploader
              image={state.image}
              onImageSelect={handleImageSelect}
              onClear={handleClear}
              isProcessing={state.isProcessing}
            />

            {state.image && !state.data && !state.isProcessing && (
              <div className="flex justify-center">
                <button
                  onClick={processImage}
                  className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center gap-3 transform hover:-translate-y-1"
                >
                  <Sparkles className="w-5 h-5" />
                  开始分析并转换
                </button>
              </div>
            )}

            {state.isProcessing && (
              <div className="flex flex-col items-center justify-center space-y-4 py-8 bg-blue-50/50 rounded-2xl border border-blue-100">
                <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
                <div className="text-center">
                  <p className="text-blue-900 font-bold text-lg">正在解析文档...</p>
                  <p className="text-blue-600 text-sm">正在识别表格结构并提取内容</p>
                </div>
              </div>
            )}

            {state.error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-6 space-y-4">
                <div className="flex items-start gap-3 text-red-700">
                  <AlertCircle className="w-6 h-6 mt-0.5 flex-shrink-0" />
                  <div className="space-y-1">
                    <p className="font-bold text-lg">分析失败</p>
                    <p className="text-sm opacity-90">{state.error}</p>
                  </div>
                </div>
                <button 
                  onClick={processImage}
                  className="flex items-center gap-2 text-sm font-semibold text-red-700 hover:text-red-800 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  重试一次
                </button>
              </div>
            )}
          </section>

          {/* 结果显示部分 */}
          {state.data && (
            <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <DataTable data={state.data} onDownload={handleDownload} />
            </section>
          )}
        </div>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm">© {new Date().getFullYear()} Image2Table Pro. 基于 Google Gemini AI 驱动。</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
