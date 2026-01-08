import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, FileText, Loader2, CheckCircle2, XCircle } from 'lucide-react'
import { cn } from '../lib/utils'

const DemoSection = () => {
  const [file, setFile] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [results, setResults] = useState(null)
  const [error, setError] = useState(null)
  const [isDragging, setIsDragging] = useState(false)

  // Mock data para simular la respuesta de Gemini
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

    // Simular procesamiento con IA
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
    <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
            Prueba la Demo en Vivo
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Sube una factura PDF o XML y mira cómo Back Contable la procesa en segundos
          </p>
        </motion.div>

        {/* Upload Area */}
        {!results && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={cn(
                'relative border-3 border-dashed rounded-2xl p-12 transition-all',
                isDragging ? 'border-primary bg-primary/5' : 'border-gray-300 bg-white',
                'hover:border-primary hover:bg-primary/5'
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
                    <Loader2 className="w-16 h-16 text-primary mx-auto mb-4 animate-spin" />
                    <h3 className="text-2xl font-semibold text-dark mb-2">
                      Procesando con IA...
                    </h3>
                    <p className="text-gray-600">
                      Extrayendo y validando datos de tu factura
                    </p>
                  </>
                ) : (
                  <>
                    <Upload className="w-16 h-16 text-primary mx-auto mb-4" />
                    <h3 className="text-2xl font-semibold text-dark mb-2">
                      Arrastra tu factura aquí
                    </h3>
                    <p className="text-gray-600 mb-4">
                      o haz clic para seleccionar un archivo
                    </p>
                    <p className="text-sm text-gray-500">
                      Formatos soportados: PDF, XML
                    </p>
                  </>
                )}
              </div>

              {file && !isProcessing && (
                <div className="mt-6 flex items-center justify-center space-x-2 text-sm text-gray-600">
                  <FileText className="w-4 h-4" />
                  <span>{file.name}</span>
                </div>
              )}

              {error && (
                <div className="mt-6 flex items-center justify-center space-x-2 text-sm text-red-600">
                  <XCircle className="w-4 h-4" />
                  <span>{error}</span>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Results Table */}
        <AnimatePresence>
          {results && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="max-w-6xl mx-auto"
            >
              {/* Success Message */}
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8 flex items-center space-x-4">
                <CheckCircle2 className="w-8 h-8 text-green-600 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-green-900 mb-1">
                    ¡Procesamiento Exitoso!
                  </h3>
                  <p className="text-green-700">
                    La factura ha sido procesada y los asientos contables están listos
                  </p>
                </div>
              </div>

              {/* Invoice Info */}
              <div className="bg-white rounded-xl shadow-xl p-8 mb-8">
                <h3 className="text-2xl font-bold text-dark mb-6">
                  Información de la Factura
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">NIT</p>
                    <p className="text-lg font-semibold text-dark">{results.nit}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Proveedor</p>
                    <p className="text-lg font-semibold text-dark">{results.proveedor}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Fecha</p>
                    <p className="text-lg font-semibold text-dark">{results.fecha}</p>
                  </div>
                </div>
                <div className="mt-6">
                  <p className="text-sm text-gray-600 mb-1">CUFE</p>
                  <p className="text-xs font-mono bg-gray-50 p-3 rounded-lg break-all">
                    {results.cufe}
                  </p>
                </div>
              </div>

              {/* Accounting Entries Table */}
              <div className="bg-white rounded-xl shadow-xl overflow-hidden">
                <div className="p-8 border-b border-gray-200">
                  <h3 className="text-2xl font-bold text-dark">
                    Asientos Contables Generados
                  </h3>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                          Cuenta
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                          Nombre
                        </th>
                        <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">
                          Débito
                        </th>
                        <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">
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
                          className="hover:bg-gray-50"
                        >
                          <td className="px-6 py-4 text-sm font-mono font-semibold text-primary">
                            {item.cuenta}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900">
                            {item.nombre}
                          </td>
                          <td className="px-6 py-4 text-sm text-right font-semibold text-gray-900">
                            ${item.debito}
                          </td>
                          <td className="px-6 py-4 text-sm text-right font-semibold text-gray-900">
                            ${item.credito}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-primary/5">
                      <tr>
                        <td colSpan="2" className="px-6 py-4 text-sm font-bold text-dark">
                          TOTALES
                        </td>
                        <td className="px-6 py-4 text-sm text-right font-bold text-dark">
                          ${results.total_debito}
                        </td>
                        <td className="px-6 py-4 text-sm text-right font-bold text-dark">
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
                    className="flex-1 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-secondary transition-colors"
                  >
                    Exportar a Texto Plano
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={resetDemo}
                    className="flex-1 px-6 py-3 bg-white text-dark border-2 border-dark rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  >
                    Procesar Otra Factura
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default DemoSection
