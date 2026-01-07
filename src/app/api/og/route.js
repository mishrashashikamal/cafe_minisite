import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url)
        const title = searchParams.get('title') || 'TableMitra'
        const description = searchParams.get('description') || 'Turn slow weekdays into loyal customers'

        return new ImageResponse(
            (
                <div
                    style={{
                        height: '100%',
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#FFF6E9',
                        backgroundImage: 'radial-gradient(circle at 25% 25%, #D4A373 0%, transparent 50%), radial-gradient(circle at 75% 75%, #2E7D32 0%, transparent 50%)',
                    }}
                >
                    {/* Logo */}
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            marginBottom: '40px',
                        }}
                    >
                        <div
                            style={{
                                width: '80px',
                                height: '80px',
                                backgroundColor: '#8B5E34',
                                borderRadius: '20px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginRight: '20px',
                            }}
                        >
                            <span style={{ color: '#FFF6E9', fontSize: '40px' }}>☕</span>
                        </div>
                        <span
                            style={{
                                fontSize: '48px',
                                fontWeight: 'bold',
                                color: '#2C1810',
                                fontFamily: 'system-ui, sans-serif',
                            }}
                        >
                            TableMitra
                        </span>
                    </div>

                    {/* Title */}
                    <div
                        style={{
                            fontSize: '64px',
                            fontWeight: 'bold',
                            color: '#2C1810',
                            textAlign: 'center',
                            maxWidth: '1000px',
                            lineHeight: '1.2',
                            marginBottom: '20px',
                            fontFamily: 'system-ui, sans-serif',
                        }}
                    >
                        {title}
                    </div>

                    {/* Description */}
                    <div
                        style={{
                            fontSize: '32px',
                            color: '#5C3B2E',
                            textAlign: 'center',
                            maxWidth: '800px',
                            lineHeight: '1.4',
                            fontFamily: 'system-ui, sans-serif',
                        }}
                    >
                        {description}
                    </div>

                    {/* CTA */}
                    <div
                        style={{
                            marginTop: '40px',
                            padding: '16px 32px',
                            backgroundColor: '#8B5E34',
                            color: '#FFF6E9',
                            borderRadius: '16px',
                            fontSize: '24px',
                            fontWeight: 'bold',
                            fontFamily: 'system-ui, sans-serif',
                        }}
                    >
                        Book Demo Call
                    </div>
                </div>
            ),
            {
                width: 1200,
                height: 630,
            }
        )
    } catch (e) {
        console.log(`${e.message}`)
        return new Response(`Failed to generate the image`, {
            status: 500,
        })
    }
}
