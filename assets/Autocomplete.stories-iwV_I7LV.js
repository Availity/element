import{j as t}from"./iframe-BkU53T4l.js";import{C as e}from"./Autocomplete-QmxnwFXp.js";import{B as i}from"./index-CnfOWSdq.js";import{P as s}from"./index-RGwa3epy.js";import{T as a}from"./index-CS2gu6cd.js";import{G as l}from"./index-ohe2PDl2.js";import{b as n,a as d}from"./Types-KT_38BI3.js";import{u,F as c}from"./index.esm-D-06ReJc.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BiI0hsw3.js";import"./index-BBgpi9p5.js";import"./index-BFNa6pY7.js";import"./index-MVgG_W0q.js";import"./index-DWUdtruP.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-C69MZahl.js";import"./memoTheme-Cd9-de7r.js";import"./styled-99esNAQw.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-CMEW-4OJ.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-BGp3QLtr.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-CNsow6nl.js";import"./SelectFocusSourceContext-B1F6-rqN.js";import"./useSlot-BeKmRYat.js";import"./mergeSlotProps-CmYC7_5y.js";import"./useForkRef-ZxxzX6XQ.js";import"./useSlotProps-BW3xkgL9.js";import"./Popover-DkScQWaS.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-BwdJxTtw.js";import"./useTheme-Bog8EVdq.js";import"./utils-32PDFaga.js";import"./TransitionGroupContext-BUU_X3zo.js";import"./useTimeout-Bc3sD9XT.js";import"./getReactElementRef-B7Cihi_P.js";import"./mergeSlotProps-ByUZQGmu.js";import"./debounce-Be36O1Ab.js";import"./Modal-DKgks7LR.js";import"./useEventCallback-Cw--V-7I.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-BZ1rlJSg.js";import"./Fade-D_Yjrfap.js";import"./Paper-D6-M7E2V.js";import"./List-BN27mwA2.js";import"./utils-DoM3o7-Q.js";import"./useControlled-Bjt8x-CI.js";import"./createSvgIcon-CK2F1zku.js";import"./OutlinedInput-C5aG71vY.js";import"./FormHelperText-9t9vGiU9.js";import"./FormControlLabel-XAqmJ4E7.js";import"./Typography-bszYh8SQ.js";import"./Switch-DJ_a3kpi.js";import"./SwitchBase-CLViKF_8.js";import"./ButtonBase-Dj7FOKxw.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-Bi6EJwV4.js";import"./RadioGroup-DyyovL-4.js";import"./FormGroup-C0b62G4_.js";import"./Stack-D_M7tJ1g.js";import"./styled-DWLxreUg.js";import"./Box-B96LI_0l.js";import"./Divider-B3ft_z72.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-BJuagyWg.js";import"./FormControl-pdxDc4py.js";import"./isMuiElement-DIX3yyPf.js";import"./Grid-BLS0YqIg.js";import"./useInfiniteQuery-BZCbcxOb.js";import"./suspense-BhiNiZDv.js";import"./useBaseQuery-DaMZuty_.js";import"./index-D430yYsB.js";import"./index-DOOEyGwd.js";import"./___vite-browser-external_commonjs-proxy-CY5tF8j7.js";import"./index-CY8VLdQ2.js";import"./Autocomplete-Cev7VBls.js";import"./Close-B3Ofzpxc.js";import"./usePreviousProps-Vof4074v.js";import"./Tooltip-gAIzOL7L.js";import"./Chip-DknHjU8Q.js";import"./IconButton-inatZj9F.js";import"./CircularProgress-DhT-3VKf.js";import"./ListSubheader-DZ02-fj1.js";import"./Button-BhmiHksV.js";import"./Container-B1P3NTXt.js";const Yt={title:"Form Components/Controlled Form/Autocomplete/ControlledAutocomplete",component:e,tags:["autodocs"],argTypes:{...d,...n}},r={render:m=>{const o=u();return t.jsx(c,{...o,children:t.jsxs("form",{onSubmit:o.handleSubmit(p=>p),children:[t.jsx(e,{...m}),t.jsxs(l,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[t.jsx(i,{disabled:!o?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>o.reset()}),t.jsx(i,{type:"submit",disabled:o?.formState?.isSubmitSuccessful,children:"Submit"})]}),o?.formState?.isSubmitSuccessful?t.jsxs(s,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[t.jsx(a,{variant:"h2",children:"Submitted Values"}),t.jsx("pre",{"data-testid":"result",children:JSON.stringify(o.getValues(),null,2)})]}):null]})})},args:{name:"controlledAutocomplete",options:["Option 1","Option 2"],rules:{required:"This is required."},FieldProps:{label:"Autocomplete Label"}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
