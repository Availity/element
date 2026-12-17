import{j as t}from"./iframe-8FkEcT6I.js";import{C as e}from"./Autocomplete-DhePzulF.js";import{B as i}from"./index-C3D6_HTH.js";import{P as s}from"./index-C2vU_2t-.js";import{T as a}from"./index-BGm_ytPu.js";import{G as l}from"./index-ziW4p0Ih.js";import{b as n,a as d}from"./Types-KT_38BI3.js";import{u,F as c}from"./index.esm-CtZkGfgm.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DpFYuiOo.js";import"./index-BKJ3mAIy.js";import"./index-D42XZoZt.js";import"./index-MVgG_W0q.js";import"./index-c0-xqsqG.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-B9B1nEdz.js";import"./memoTheme-C2F4pzxA.js";import"./styled-BDaoPkeP.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-Cwb6t2yW.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-DpOWKDro.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-tvYHC6wC.js";import"./SelectFocusSourceContext-CH-Ww0vm.js";import"./useSlot-WMbjaIPL.js";import"./mergeSlotProps-Ded430Q7.js";import"./useForkRef-Bknt8_UT.js";import"./useSlotProps-BFl85qxR.js";import"./Popover-J7K0b-xg.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-GCbVdyyR.js";import"./useTheme-BVZYpPN7.js";import"./utils-KwPREdjo.js";import"./TransitionGroupContext-DHwmb3MW.js";import"./useTimeout-DwwiMoar.js";import"./getReactElementRef-DgKOj6Ws.js";import"./mergeSlotProps-DKwjCwS7.js";import"./debounce-Be36O1Ab.js";import"./Modal-B7rq_Fpd.js";import"./useEventCallback-DQQJtGv7.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-C01_D4po.js";import"./Fade-jlgom09a.js";import"./Paper-DHzHN04T.js";import"./List-D27I8x02.js";import"./utils-DoM3o7-Q.js";import"./useControlled-B2Pmr-dA.js";import"./createSvgIcon-D8Guzyzh.js";import"./OutlinedInput-BjGP-Xra.js";import"./FormHelperText-BeW9yLYe.js";import"./FormControlLabel-N8zOGGAi.js";import"./Typography-D2aM746T.js";import"./Switch-6YNoFV6t.js";import"./SwitchBase-BzftUbGZ.js";import"./ButtonBase-Bw7kG6CK.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-C3ztVVU7.js";import"./RadioGroup-Djq15siS.js";import"./FormGroup-CIUamxwX.js";import"./Stack-XJHtI-zf.js";import"./styled-WYZz314j.js";import"./Box-Cta2HApz.js";import"./Divider-DmuAAuDs.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-EZETHD_G.js";import"./FormControl-BFx8c1QM.js";import"./isMuiElement-D2ZM5MvW.js";import"./Grid-VARx5U3o.js";import"./useInfiniteQuery-DTPt6dyd.js";import"./suspense-CNdr1EJJ.js";import"./useBaseQuery-B66yz6-z.js";import"./index-P9h7Zmhl.js";import"./index-4A2FJzmm.js";import"./___vite-browser-external_commonjs-proxy-CZOPE9LX.js";import"./index-CY8VLdQ2.js";import"./Autocomplete-U3qaWabk.js";import"./Close-DiEHqRiz.js";import"./usePreviousProps-CSgD5CR7.js";import"./Tooltip-DKN2D2rF.js";import"./Chip-CygQyH3-.js";import"./IconButton-C1tab3Jl.js";import"./CircularProgress-Criw4W4c.js";import"./ListSubheader-DcP9nqd7.js";import"./Button-BJZMwRMs.js";import"./Container-BY1_CIf8.js";const Yt={title:"Form Components/Controlled Form/Autocomplete/ControlledAutocomplete",component:e,tags:["autodocs"],argTypes:{...d,...n}},r={render:m=>{const o=u();return t.jsx(c,{...o,children:t.jsxs("form",{onSubmit:o.handleSubmit(p=>p),children:[t.jsx(e,{...m}),t.jsxs(l,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[t.jsx(i,{disabled:!o?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>o.reset()}),t.jsx(i,{type:"submit",disabled:o?.formState?.isSubmitSuccessful,children:"Submit"})]}),o?.formState?.isSubmitSuccessful?t.jsxs(s,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[t.jsx(a,{variant:"h2",children:"Submitted Values"}),t.jsx("pre",{"data-testid":"result",children:JSON.stringify(o.getValues(),null,2)})]}):null]})})},args:{name:"controlledAutocomplete",options:["Option 1","Option 2"],rules:{required:"This is required."},FieldProps:{label:"Autocomplete Label"}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => {
    const methods = useForm();
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledAutocomplete {...args} />
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledAutocomplete',
    options: ['Option 1', 'Option 2'],
    rules: {
      required: 'This is required.'
    },
    FieldProps: {
      label: 'Autocomplete Label'
    }
  }
}`,...r.parameters?.docs?.source}}};const Zt=["_ControlledAutoComplete"];export{r as _ControlledAutoComplete,Zt as __namedExportsOrder,Yt as default};
