import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, Upload, FileText, Loader2, CheckCircle2 } from 'lucide-react'
import { useState, useCallback } from 'react'
import { cn } from '../lib/utils'

const Demo = () => {
  const [file, setFile] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [results, setResults] = useState(null)
  const [error, setError] = useState(null)
  const [isDragging, setIsDragging] = useState(false)

  const mockResults = {
    nit: '900123456-7',
    proveedor: 'Proveedor Demo S.A.S',
    fecha: '2026-01-08',
    cufe: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0',
    items: [
      { cuenta: '6205', nombre: 'Gastos de Personal', debito: '5.000.000', credito: '0' },
      { cuenta: '2365', nombre: 'Retención en la Fuente', debito: '0', credito: '550.000' },
      { cuenta: '2367', nombre: 'IVA Retenido', debito: '0', credito: '190.000' },
      { cuenta: '2335', nombre: 'Costos y Gastos por Pagar', debito: '0', credito: '4.260.000' },
    ],
    total_debito: '5.000.000',
    total_credito: '5.000.000'
  }

  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
    
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile && (droppedFile.type === 'application/pdf' || droppedFile.type === 'text/xml')) {
      processFile(droppedFile)
    } else {
      setError('Solo se permiten archivos PDF o XML')
    }
  }, [])

  const handleFileInput = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile) {
      processFile(selectedFile)
    }
  }

  const processFile = async (selectedFile) => {
    setFile(selectedFile)
    setError(null)
    setResults(null)
    setIsProcessing(true)

    await new Promise(resolve => setTimeout(resolve, 2500))

    setIsProcessing(false)
    setResults(mockResults)
  }

  const resetDemo = () => {
    setFile(null)
    setResults(null)
    setError(null)
    setIsProcessing(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-white">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link to="/" className="inline-flex items-center space-x-2 text-dark hover:text-primary transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Volver al inicio</span>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-full mb-6"
          >
            <span className="text-sm font-medium text-primary">
              🚀 Demo Interactiva
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-dark mb-4"
          >
            Prueba Back Contable en Acción
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Carga una factura PDF o XML y observa cómo nuestra IA genera asientos contables automáticamente
          </motion.p>
        </div>

        {/* Upload Area */}
        {!results && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-3xl mx-auto mb-12"
          >
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={cn(
                'relative border-3 border-dashed rounded-2xl p-16 transition-all shadow-xl',
                isDragging ? 'border-primary bg-primary/5 scale-105' : 'border-gray-300 bg-white',
                'hover:border-primary hover:bg-primary/5 hover:scale-105'
              )}
            >
              <input
                type="file"
                accept=".pdf,.xml"
                onChange={handleFileInput}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                disabled={isProcessing}
              />

              <div className="text-center">
                {isProcessing ? (
                  <>
                    <div className="relative mb-6">
                      <Loader2 className="w-20 h-20 text-primary mx-auto animate-spin" />
                      <div className="absolute inset-0 blur-xl opacity-30">
                        <Loader2 className="w-20 h-20 text-primary mx-auto animate-spin" />
                      </div>
                    </div>
                    <h3 className="text-3xl font-bold text-dark mb-3">
                      Procesando con IA...
                    </h3>
                    <p className="text-lg text-gray-600 mb-4">
                      Extrayendo y validando datos de tu factura
                    </p>
                    <div className="flex flex-col space-y-2 text-sm text-gray-500">
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                        <span>Leyendo documento...</span>
                      </div>
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-100"></div>
                        <span>Extrayendo datos...</span>
                      </div>
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-200"></div>
                        <span>Generando asientos contables...</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <Upload className="w-20 h-20 text-primary mx-auto mb-6" />
                    <h3 className="text-3xl font-bold text-dark mb-3">
                      Arrastra tu factura aquí
                    </h3>
                    <p className="text-lg text-gray-600 mb-4">
                      o haz clic para seleccionar un archivo
                    </p>
                    <div className="inline-flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4" />
                        <span>PDF</span>
                      </div>
                      <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4" />
                        <span>XML</span>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {file && !isProcessing && (
                <div className="mt-6 flex items-center justify-center space-x-2 text-gray-600">
                  <FileText className="w-5 h-5" />
                  <span className="font-medium">{file.name}</span>
                </div>
              )}

              {error && (
                <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                  {error}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Results */}
        {results && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Success Banner */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-8 text-white shadow-2xl">
              <div className="flex items-center space-x-4">
                <CheckCircle2 className="w-12 h-12 flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold mb-2">
                    ¡Procesamiento Exitoso!
                  </h3>
                  <p className="text-white/90">
                    Tu factura ha sido procesada correctamente. Los asientos contables están listos para exportar.
                  </p>
                </div>
              </div>
            </div>

            {/* Invoice Details */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-primary to-secondary p-6">
                <h3 className="text-2xl font-bold text-white">
                  Información de la Factura
                </h3>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div>
                    <p className="text-sm text-gray-600 mb-1 font-medium">NIT</p>
                    <p className="text-xl font-bold text-dark">{results.nit}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1 font-medium">Proveedor</p>
                    <p className="text-xl font-bold text-dark">{results.proveedor}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1 font-medium">Fecha</p>
                    <p className="text-xl font-bold text-dark">{results.fecha}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2 font-medium">CUFE (Código Único de Factura Electrónica)</p>
                  <p className="text-xs font-mono bg-gray-50 p-4 rounded-xl break-all border-2 border-gray-200">
                    {results.cufe}
                  </p>
                </div>
              </div>
            </div>

            {/* Accounting Table */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-primary to-secondary p-6">
                <h3 className="text-2xl font-bold text-white">
                  Asientos Contables Generados
                </h3>
                <p className="text-white/80 mt-1">
                  Listos para exportar a cualquier software contable
                </p>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b-2 border-gray-200">
                    <tr>
                      <th className="px-8 py-5 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                        Cuenta
                      </th>
                      <th className="px-8 py-5 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                        Descripción
                      </th>
                      <th className="px-8 py-5 text-right text-sm font-bold text-gray-700 uppercase tracking-wider">
                        Débito
                      </th>
                      <th className="px-8 py-5 text-right text-sm font-bold text-gray-700 uppercase tracking-wider">
                        Crédito
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {results.items.map((item, index) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="hover:bg-primary/5 transition-colors"
                      >
                        <td className="px-8 py-5 text-base font-mono font-bold text-primary">
                          {item.cuenta}
                        </td>
                        <td className="px-8 py-5 text-base text-gray-900">
                          {item.nombre}
                        </td>
                        <td className="px-8 py-5 text-base text-right font-semibold text-gray-900">
                          ${item.debito}
                        </td>
                        <td className="px-8 py-5 text-base text-right font-semibold text-gray-900">
                          ${item.credito}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-gradient-to-r from-primary/10 to-secondary/10 border-t-2 border-primary">
                    <tr>
                      <td colSpan="2" className="px-8 py-5 text-lg font-bold text-dark">
                        TOTALES
                      </td>
                      <td className="px-8 py-5 text-lg text-right font-bold text-dark">
                        ${results.total_debito}
                      </td>
                      <td className="px-8 py-5 text-lg text-right font-bold text-dark">
                        ${results.total_credito}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Action Buttons */}
              <div className="p-8 bg-gray-50 flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
                >
                  📊 Exportar Texto Plano
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 px-8 py-4 bg-white text-dark border-2 border-gray-300 rounded-xl font-bold text-lg hover:bg-gray-50 hover:border-dark transition-all"
                >
                  💾 Descargar Excel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={resetDemo}
                  className="flex-1 px-8 py-4 bg-dark text-white rounded-xl font-bold text-lg hover:bg-gray-800 transition-all"
                >
                  ➕ Procesar Otra
                </motion.button>
              </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-12 text-center text-white shadow-2xl">
              <h3 className="text-3xl font-bold mb-4">
                ¿Listo para automatizar tu contabilidad?
              </h3>
              <p className="text-xl text-white/90 mb-8">
                Únete a cientos de contadores que ya están ahorrando tiempo con Back Contable
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-4 bg-white text-primary rounded-xl font-bold text-lg hover:bg-gray-100 transition-all shadow-xl"
              >
                Comenzar Prueba Gratis
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Demo
